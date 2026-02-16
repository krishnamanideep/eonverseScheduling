import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AiService {
    private readonly logger = new Logger(AiService.name);
    private client: OpenAI | null = null;

    constructor(private config: ConfigService) {
        const key = this.config.get<string>('OPENAI_API_KEY');
        if (key) {
            this.client = new OpenAI({ apiKey: key });
            this.logger.log('OpenAI client initialized');
        } else {
            this.logger.warn('No OPENAI_API_KEY — AI features will use fallbacks');
        }
    }

    private async chat(systemPrompt: string, userPrompt: string): Promise<string | null> {
        if (!this.client) return null;
        try {
            const response = await this.client.chat.completions.create({
                model: 'gpt-4o-mini',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt },
                ],
                temperature: 0.3,
                max_tokens: 2000,
            });
            return response.choices[0]?.message?.content || null;
        } catch (err) {
            this.logger.error('OpenAI call failed', err);
            return null;
        }
    }

    // ─── Scene Analysis ─────────────────────────────────────
    async analyzeScene(scene: {
        sceneNumber: string;
        intExt: string;
        dayNight: string;
        description: string;
        pages: number;
        cast?: { name: string }[];
        props?: string[];
        vehicles?: string[];
        specialEquipment?: string[];
    }) {
        const prompt = `Analyze this film scene:
Scene ${scene.sceneNumber}: ${scene.intExt}. ${scene.description} - ${scene.dayNight}
Pages: ${scene.pages}, Cast: ${scene.cast?.length ?? 0}, Props: ${scene.props?.join(', ') || 'none'}
Vehicles: ${scene.vehicles?.join(', ') || 'none'}, Special Equipment: ${scene.specialEquipment?.join(', ') || 'none'}

Return JSON: { "complexity": 1-10, "setupTime": minutes, "coverage": "recommended shots", "riskFactors": ["list"], "moodTone": "description" }`;

        const result = await this.chat(
            'You are a veteran 1st AD. Analyze scenes for production scheduling. Return only valid JSON.',
            prompt,
        );

        if (result) {
            try {
                return JSON.parse(result);
            } catch {
                this.logger.warn('Failed to parse AI scene analysis');
            }
        }

        // Deterministic fallback
        const castCount = scene.cast?.length ?? 0;
        const hasVehicles = (scene.vehicles?.length ?? 0) > 0;
        const hasSpecialEquipment = (scene.specialEquipment?.length ?? 0) > 0;
        const complexity = Math.min(10, Math.ceil(scene.pages * 1.5 + castCount * 0.5 + (hasVehicles ? 2 : 0) + (hasSpecialEquipment ? 2 : 0)));
        return {
            complexity,
            setupTime: Math.round(scene.pages * 20 + complexity * 5),
            coverage: scene.pages > 3 ? 'Master, medium, close-up, reversal coverage' : 'Standard master and coverage',
            riskFactors: [
                ...(scene.intExt === 'EXT' ? ['Weather dependent'] : []),
                ...(scene.dayNight === 'NIGHT' ? ['Night shoot — turnaround rules'] : []),
                ...(hasVehicles ? ['Vehicle coordination'] : []),
                ...(castCount > 4 ? ['Large cast coordination'] : []),
            ],
            moodTone: scene.dayNight === 'NIGHT' ? 'Dramatic, moody' : 'Natural, conversational',
        };
    }

    // ─── Schedule Optimization ──────────────────────────────
    async optimizeSchedule(shootDay: {
        dayNumber: number;
        scenes: { sceneNumber: string; intExt: string; dayNight: string; pages: number; description: string }[];
    }) {
        const sceneList = shootDay.scenes.map(s => `Scene ${s.sceneNumber}: ${s.intExt}/${s.dayNight} (${s.pages}p) - ${s.description.substring(0, 60)}`).join('\n');
        const prompt = `Optimize this shoot day schedule:\nDay ${shootDay.dayNumber}:\n${sceneList}\n\nProvide JSON: { "optimizedOrder": ["scene numbers"], "notes": "reasoning", "estimatedWrap": "HH:MM" }`;

        const result = await this.chat(
            'You are a line producer optimizing daily shooting schedules. Consider lighting, company moves, cast availability. Return only valid JSON.',
            prompt,
        );

        if (result) {
            try {
                return JSON.parse(result);
            } catch {
                this.logger.warn('Failed to parse AI schedule optimization');
            }
        }

        return {
            optimizedOrder: shootDay.scenes.map(s => s.sceneNumber),
            notes: 'Default order maintained. Suggest grouping INT/EXT and DAY/NIGHT scenes together.',
            estimatedWrap: '19:00',
        };
    }

    // ─── Call Sheet Summary ─────────────────────────────────
    async generateCallSheetSummary(data: {
        dayNumber: number;
        date: string;
        scenes: { sceneNumber: string; description: string }[];
        location?: string;
    }) {
        const prompt = `Generate a call sheet summary:\nDay ${data.dayNumber} — ${data.date}\nLocation: ${data.location || 'TBD'}\nScenes: ${data.scenes.map(s => `${s.sceneNumber}: ${s.description.substring(0, 40)}`).join(', ')}\n\nReturn JSON: { "summary": "one paragraph", "safetyNotes": "safety reminders" }`;

        const result = await this.chat(
            'You are a production coordinator. Write clear, professional call sheet summaries. Return only valid JSON.',
            prompt,
        );

        if (result) {
            try {
                return JSON.parse(result);
            } catch {
                this.logger.warn('Failed to parse AI call sheet summary');
            }
        }

        return {
            summary: `Day ${data.dayNumber} covers ${data.scenes.length} scene(s) at ${data.location || 'TBD'}. Please arrive prepared and check departmental notes.`,
            safetyNotes: 'Safety meeting at call time. Report any hazards immediately. Know your nearest exit and fire extinguisher location.',
        };
    }

    // ─── Script Breakdown ───────────────────────────────────
    async breakdownScript(text: string) {
        const prompt = `Break down this script excerpt into production elements:\n\n${text.substring(0, 3000)}\n\nReturn JSON: { "scenes": [{ "sceneNumber": "", "intExt": "", "dayNight": "", "location": "", "description": "", "cast": [], "props": [], "wardrobe": [], "vehicles": [], "specialEquipment": [] }] }`;

        const result = await this.chat(
            'You are a script supervisor performing a detailed script breakdown. Identify every production element. Return only valid JSON.',
            prompt,
        );

        if (result) {
            try {
                return JSON.parse(result);
            } catch {
                this.logger.warn('Failed to parse AI script breakdown');
            }
        }

        return null;
    }

    // ─── Conflict Detection ─────────────────────────────────
    async detectConflicts(shootDays: {
        dayNumber: number;
        date: string;
        scenes: { sceneNumber: string; cast?: { name: string }[]; locationId?: string }[];
        locationId?: string;
    }[]) {
        const daysSummary = shootDays.map(d => ({
            day: d.dayNumber,
            date: d.date,
            location: d.locationId,
            scenes: d.scenes.map(s => ({
                scene: s.sceneNumber,
                cast: s.cast?.map(c => c.name) || [],
                location: s.locationId,
            })),
        }));

        const prompt = `Detect scheduling conflicts:\n${JSON.stringify(daysSummary, null, 2)}\n\nReturn JSON: { "conflicts": [{ "type": "cast_overlap|location_conflict|turnaround", "description": "", "severity": "high|medium|low", "days": [numbers] }] }`;

        const result = await this.chat(
            'You are a scheduling coordinator. Detect conflicts like cast double-bookings, insufficient turnaround time, and location conflicts. Return only valid JSON.',
            prompt,
        );

        if (result) {
            try {
                return JSON.parse(result);
            } catch {
                this.logger.warn('Failed to parse AI conflict detection');
            }
        }

        return { conflicts: [] };
    }
}

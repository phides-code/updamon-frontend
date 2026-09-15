import type { Sitrep } from '../types';

const SIZE_UNITS: Record<string, number> = {
    b: 1,
    k: 1024,
    kb: 1024,
    ki: 1024,
    kib: 1024,
    m: 1024 ** 2,
    mb: 1024 ** 2,
    mi: 1024 ** 2,
    mib: 1024 ** 2,
    g: 1024 ** 3,
    gb: 1024 ** 3,
    gi: 1024 ** 3,
    gib: 1024 ** 3,
    t: 1024 ** 4,
    tb: 1024 ** 4,
    ti: 1024 ** 4,
    tib: 1024 ** 4,
};

const parseHumanSize = (raw: string): number | null => {
    const match = raw.trim().match(/^(\d+(?:\.\d+)?)([a-zA-Z]*)$/);
    if (!match) {
        return null;
    }
    const value = Number(match[1]);
    const unit = (match[2] || 'b').toLowerCase();
    const multiplier = SIZE_UNITS[unit];
    if (!Number.isFinite(value) || multiplier === undefined) {
        return null;
    }
    return value * multiplier;
};

const percentUsed = (used: number, total: number): number | null =>
    total > 0 ? Math.round((used / total) * 100) : null;

/** Memory used% from `free -h` Mem line (used/total). */
export const parseMemUsedPercent = (freeOutput: string): number | null => {
    const tabular = freeOutput.match(/^Mem:\s+(\S+)\s+(\S+)/m);
    if (tabular) {
        const total = parseHumanSize(tabular[1]);
        const used = parseHumanSize(tabular[2]);
        if (total !== null && used !== null) {
            return percentUsed(used, total);
        }
    }

    const labeledTotal = freeOutput.match(
        /Mem:.*?(\d+(?:\.\d+)?[A-Za-z]*)\s+total/i,
    );
    const labeledUsed = freeOutput.match(
        /Mem:.*?(\d+(?:\.\d+)?[A-Za-z]*)\s+used/i,
    );
    if (labeledTotal && labeledUsed) {
        const total = parseHumanSize(labeledTotal[1]);
        const used = parseHumanSize(labeledUsed[1]);
        if (total !== null && used !== null) {
            return percentUsed(used, total);
        }
    }

    return null;
};

/** Root filesystem Use% from `df -h`. */
export const parseDiskUsedPercent = (dfOutput: string): number | null => {
    for (const line of dfOutput.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('Filesystem')) {
            continue;
        }
        if (!/(?:^|\s)\/\s*$/.test(trimmed)) {
            continue;
        }
        const pct = trimmed.match(/(\d+)%/);
        if (pct) {
            return Number(pct[1]);
        }
    }

    const fallback = dfOutput.match(/^\S+\s+\S+\s+\S+\s+\S+\s+(\d+)%/m);
    return fallback ? Number(fallback[1]) : null;
};

/** 1-minute load average from `w` / who header. */
export const parseLoadAverage = (whoOutput: string): string | null => {
    const match = whoOutput.match(/load average:\s*([\d.]+)/i);
    return match ? match[1] : null;
};

/** Uptime text from `w` / who header (between `up` and user count). */
export const parseUptime = (whoOutput: string): string | null => {
    const match = whoOutput.match(/\bup\s+(.+?),\s+\d+\s+users?,/i);
    if (!match) {
        return null;
    }
    const uptime = match[1].replace(/\s+/g, ' ').trim();
    return uptime || null;
};

export const formatSitrepSummary = (
    sitrep: Pick<Sitrep, 'free' | 'df' | 'who'>,
): string => {
    const parts: string[] = [];

    const mem = parseMemUsedPercent(sitrep.free);
    if (mem !== null) {
        parts.push(`mem ${mem}%`);
    }

    const disk = parseDiskUsedPercent(sitrep.df);
    if (disk !== null) {
        parts.push(`disk ${disk}%`);
    }

    const load = parseLoadAverage(sitrep.who);
    if (load !== null) {
        parts.push(`load ${load}`);
    }

    const uptime = parseUptime(sitrep.who);
    if (uptime !== null) {
        parts.push(`up ${uptime}`);
    }

    return parts.join(' · ');
};

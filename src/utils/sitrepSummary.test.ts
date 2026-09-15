import { describe, expect, it } from 'vitest';
import {
    formatSitrepSummary,
    parseDiskUsedPercent,
    parseLoadAverage,
    parseMemUsedPercent,
    parseUptime,
} from './sitrepSummary';

const realFree = `               total        used        free      shared  buff/cache   available
Mem:            15Gi       4.7Gi       5.8Gi       431Mi       5.7Gi        10Gi
Swap:           12Gi          0B        12Gi`;

const realDf = `Filesystem      Size  Used Avail Use% Mounted on
udev            7.7G     0  7.7G   0% /dev
tmpfs           1.6G  1.9M  1.6G   1% /run
/dev/nvme0n1p2  221G   95G  116G  46% /
tmpfs           7.7G   74M  7.7G   1% /dev/shm
/dev/sda1       477G  383G   95G  81% /media/steve/3264-3130`;

const realWho = ` 20:36:02 up 1 day,  7:01,  1 user,  load average: 0.40, 0.64, 0.61
USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU  WHAT
steve     tty2     -                Sat13   31:01m 22:54   0.07s /usr/libexec/gnome-session-binary`;

describe('sitrepSummary', () => {
    it('parses mem used% from free -h', () => {
        expect(parseMemUsedPercent(realFree)).toBe(31);
    });

    it('parses mem used% from labeled free text', () => {
        expect(parseMemUsedPercent('Mem: 16G total, 4G used, 12G free')).toBe(
            25,
        );
    });

    it('parses root disk Use% from df -h', () => {
        expect(parseDiskUsedPercent(realDf)).toBe(46);
    });

    it('parses 1-minute load average from w', () => {
        expect(parseLoadAverage(realWho)).toBe('0.40');
    });

    it('parses uptime from w', () => {
        expect(parseUptime(realWho)).toBe('1 day, 7:01');
        expect(
            parseUptime(
                '10:00:00 up  3:42,  2 users,  load average: 0.1, 0.2, 0.3',
            ),
        ).toBe('3:42');
        expect(
            parseUptime(
                '10:00:00 up 5 min,  1 user,  load average: 0.0, 0.0, 0.0',
            ),
        ).toBe('5 min');
    });

    it('formats a concise summary line', () => {
        expect(
            formatSitrepSummary({
                free: realFree,
                df: realDf,
                who: realWho,
            }),
        ).toBe('mem 31% · disk 46% · load 0.40 · up 1 day, 7:01');
    });

    it('omits parts that cannot be parsed', () => {
        expect(
            formatSitrepSummary({
                free: 'unparseable',
                df: realDf,
                who: 'no load here',
            }),
        ).toBe('disk 46%');
    });
});

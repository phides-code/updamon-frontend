export interface Computer {
    id: string;
    hostname: string;
    ip: string;
    os: string;
    kernel: string;
    model: string;
    ram: string;
    cpu: string;
    storage: string;
    createdOn: number;
}

export interface Sitrep {
    id: string;
    hostname: string;
    aptlog: string;
    last: string;
    wap: string;
    free: string;
    df: string;
    who: string;
    tailscale: string;
    bluetooth: string;
    createdOn: number;
}

export interface ApiResponse<T> {
    data: T | null;
    error: string | null;
}

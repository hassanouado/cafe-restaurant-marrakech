export function isOpen(): boolean {
    const now = new Date();
    // Adjust for Morocco time (GMT+1 usually, but let's assume system time for now or handle timezone)
    // User didn't specify timezone handling strictness, so we'll use local time of the user/server for simplicity
    // or better, hardcode UTC+1 if possible. 
    // Let's just use local time for the demo.

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const time = hours * 60 + minutes;

    const openTime = 11 * 60 + 30; // 11:30
    const closeTime = 23 * 60; // 23:00

    return time >= openTime && time < closeTime;
}

export function getStatusText(dict: any, isOpen: boolean): string {
    return isOpen ? dict.common.open : dict.common.closed;
}

import { Timer } from "./timer.js";

export class CountDown {
    intervalId = null;
    loopTime = 1000;
    constructor(dueTime, parentSelector = 'body') {
        this.dueTimeMS = new Date(dueTime).getTime();
        this.parent = document.querySelector(parentSelector);
        this.play();
    }
    get remainingTimeMS() {
        return this.dueTimeMS - Date.now();
    }
    getPretyTime() {
        const timeParsed = Timer.formatTime(this.remainingTimeMS);
        return `${timeParsed.days}:${padNum(timeParsed.hrs)}:${padNum(timeParsed.min)}:${padNum(timeParsed.sec)}`;
        // return getTimeStrAs(this.remainingTimeMS, 'day:hour:minute:second', ':');
    }
    play() {
        this.pause();
        this.presentTime();
        this.intervalId = setInterval(() => this.presentTime(), this.loopTime);
    }
    pause() {
        if (!this.intervalId) return;
        clearInterval(this.intervalId);
        this.intervalId = null;
    }
    presentTime() {
        this.parent.innerText = this.getPretyTime();
    }
}


// function getTimeStrAs(dateLike, format = 'year/month/day/hour/minute/second/mil', formatSeperator = '/', pad = 2) {
//     const time = new Date(dateLike);
//     const formatLevelsStr = 'year/month/date/hour/minute/second/mil/day';
//     const formatLevels = formatLevelsStr.split('/');
//     const splitedFormat = format.split(formatSeperator);
//     if (splitedFormat.some(c => !formatLevels.includes(c))) throw new Error(`Invalid format!, only valid words are: ${formatLevels.join(', ')} - splited by the given formatSeperator (default '/'). for example, a valid format is: 'day/month/year'`);
//     const resArr = splitedFormat.map(c => {
//         switch (c) {
//             case formatLevels[0]: return time.getFullYear();             // 'year'
//             case formatLevels[1]: return time.getMonth()+1;              // 'month
//             case formatLevels[2]: return time.getDate();                 // 'date'
//             case formatLevels[3]: return time.getHours();                // 'hour'
//             case formatLevels[4]: return time.getMinutes();              // 'minute'
//             case formatLevels[5]: return time.getMilliseconds() / 1000;  // 'second'
//             case formatLevels[6]: return time.getMilliseconds();         // 'mil'
//             case formatLevels[7]: return time.getDay()+1;                // 'day'
//         }
//     }).map(c => padNum(c, pad));
//     return resArr.join(formatSeperator);
// }


function padNum(num = 0, length = 2) {
    var numStr = num.toString();
    if (numStr.length >= length) return numStr;
    return '0'.repeat(length-numStr.length) + numStr;
}
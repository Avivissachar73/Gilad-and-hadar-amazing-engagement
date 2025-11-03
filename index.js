import { CountDown } from "./CountDown.class.js";


document.body.onload = () => {
    console.log('WOWO');
    new CountDown('2025-11-08T20:00:00Z', '.timer');
}

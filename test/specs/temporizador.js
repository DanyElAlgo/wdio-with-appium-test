import { expect } from '@wdio/globals'
import TimerPage from '../../pageObjects/timerPage.js'

describe('App de Temporizador en Android', () => {
    it('Validar que se abra la app de Reloj', async () => {
        await TimerPage.timerTab.waitForDisplayed({ timeout: 5000 });
        await expect(TimerPage.timerTab).toBeDisplayed();
    });
    it('Crear una nueva temporizador', async () => {
        await TimerPage.openTimerTab();
        await TimerPage.setTimer("1234");
        await TimerPage.startTimer();

        const isDisplayed = await TimerPage.startButton.isDisplayed();
        expect(isDisplayed).toBe(true);
    });


});
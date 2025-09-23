import { expect } from '@wdio/globals'
import AlarmPage from '../../pageObjects/alarmPage.js'

describe('App de Alarma en Android', () => {

  it('Validar que se abra la app de Reloj', async () => {
    await AlarmPage.alarmTab.waitForDisplayed({ timeout: 5000 });
    await expect(AlarmPage.alarmTab).toBeDisplayed();
  });

  it('Crear una nueva alarma', async () => {
    await AlarmPage.openAlarmTab();
    await AlarmPage.createAlarm("7", "30");

    const isDisplayed = await AlarmPage.isAlarmDisplayed("7:30");
    expect(isDisplayed).toBe(true);
  });
//  wait some time

});


describe('App de Alarma en Android', () => {

    it('Validar que se abra la app de Reloj', async () => {
        await expect(AlarmPage.alarmTab).toBeDisplayed();
    });

    it('Crear una nueva alarma Cancelando', async () => {
        await AlarmPage.openAlarmTab();
        await AlarmPage.cancelAlarm("11", "30");

        const cancelledAlarm = await AlarmPage.alarmWithTime("11:30");
        await expect(cancelledAlarm).not.toExist();
    });

});
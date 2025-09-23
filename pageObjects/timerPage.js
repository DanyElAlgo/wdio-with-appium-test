class timerPage {
    get timerTab() { return $('~Timer'); }
    get startButton() { return $('android=new UiSelector().className("android.widget.FrameLayout").instance(7)'); }

    async openTimerTab() {
        await this.timerTab.waitForDisplayed({ timeout: 5000 });
        await this.timerTab.click();
    }
    async startTimer() {
        await this.startButton.waitForDisplayed({ timeout: 5000 });
        await this.startButton.click();
    }
    async setTimer(time){
    for (let i = 0; i < time.length; i++) {
        const digit = time[i];
        const digitElement = $(`android=new UiSelector().text("${digit}")`);
        await digitElement.waitForDisplayed({ timeout: 5000 });
        await digitElement.click();
        }
    }
}

module.exports = new timerPage();
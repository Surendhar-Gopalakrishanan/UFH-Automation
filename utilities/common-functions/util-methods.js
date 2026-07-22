//const { Days } = require('../testdata/days');
import days from '../testdata/days';
let newDay;
class UtilMethods {
    constructor(page) {
        this.page = page;
        this.calendarButton = '//*[@aria-label="Choose Date"]'
        
    }
    

    async takeFullPageScreenshot(name) {
        try {
            await this.page.screenshot({
                path: `./utilities/screenshots/${name}.png`,
                fullPage: true
            });
        } catch (error) {
            console.error(`Screenshot failed: ${error}`);
        }
    }

    async getResponse(url, element, action) {
        const responsePromise = this.page.waitForResponse(response => response.url().includes(url));
        if (action === "click") {
            await this.page.click(element);
        }
        const response = await responsePromise;
        console.log(`Response status: ${response.status()}`);
        await expect(response.ok()).toBeTruthy();
    }
    async waitForUrlsOnPageLoad(urls) {
        let urlArray = Array.isArray(urls) ? urls : [urls];

        // Set up waiting for all URLs
        let waiters = urlArray.map(url =>
            this.page.waitForResponse(res => res.url().includes(url), { timeout: 30000 })
        );

        return Promise.all(waiters);
    }
    async getResponseOnlyUrl(url) {
        try {
            console.log(url)
            await this.page.waitForTimeout(5000)
            const response = await this.page.waitForResponse(response => response.url().includes(url));
            console.log(`Response status: ${response.status()}`);
            return response.text();
        }
        catch (error) {
            console.log(` error in response ${error}`)
        }
    }
    

    async getCurrentDate(timezone) {
        return new Date().toLocaleDateString('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
            timeZone: timezone
        });
    }

    async getDate(timezone) {
        const currentDateStr = await this.getCurrentDate(timezone);
        console.log(`Current date: ${currentDateStr}`);
        return currentDateStr;
    }

    async getDay(timezone) {
        const currentDateStr =await  this.getCurrentDate(timezone);
        console.log(` current date is  ${currentDateStr}`)
        let currentDay = new Date(currentDateStr).getDay();
        console.log(`Current day (numeric): ${currentDay}`);
        return this.convertNumericDay(currentDay);
    }

    async convertNumericDay(currentDay) {
        let actualDay = days[currentDay];
        console.log(`Converted day: ${actualDay}`);
        return actualDay;
    }

    async getCurrentTimeInTimezone(timezone) {
        const now = new Date();
        const options = {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
            timeZone: timezone,
        };
        const formatter = new Intl.DateTimeFormat('en-US', options);
        const formattedTime = formatter.format(now);
        console.log(`Formatted time: ${formattedTime}`);
        return formattedTime;
    }

    async isCurrentTimeGreaterThan(currentTime, lastPickupTime) {
        console.log(`Comparing current time: ${currentTime} with last pickup: ${lastPickupTime}`);
        const current = this.convertTime12hrFormat(currentTime);
        const last = this.convertTime12hrFormat(lastPickupTime);

        if (current.hours === last.hours) {
            return current.minutes > last.minutes;
        }
        return current.hours > last.hours;
    }

    async convertTime12hrFormat(time12hr) {
        let [time, period] = time12hr.trim().split(' ');
        let [hours, minutes] = time.split(':').map(Number);

        if (period === 'AM' && hours === 12) {
            hours = 0;
        } else if (period === 'PM' && hours !== 12) {
            hours += 12;
        }

        console.log(`Converted 24-hr time: ${hours}:${minutes}`);
        return { hours, minutes };
    }
    // function to add number of days in the date
    /*async addDaysToDate(dateString, numberOfDays) {
        // Convert MM/DD/YYYY string to a Date object
        const [month, day, year] = dateString.split('/').map(Number);
        const date = new Date(year, month - 1, day); // month is 0-indexed in JS

        // Add specified number of days
        date.setDate(date.getDate() + numberOfDays);

        // Format back to MM/DD/YYYY
        const newMonth = String(date.getMonth() + 1).padStart(2, '0');
        newDay = String(date.getDate()).padStart(2, '0');
        const newYear = date.getFullYear();

        return `${newMonth}/${newDay}/${newYear}`;
    }*/
   async addDaysToDate(dateStr, daysToAdd) {
  // Expecting format "mm/dd/yyyy"
  const [month, day, year] = dateStr.split("/").map(Number);

  // Create Date object (month is 0-based in JS)
  const date = new Date(year, month - 1, day);

  // Validate date
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format. Use mm/dd/yyyy");
  }

  // Add days
  date.setDate(date.getDate() + daysToAdd);

  // Format back to mm/dd/yyyy
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const yyyy = date.getFullYear();

  return `${mm}/${dd}/${yyyy}`;
}

    // this function is used to calculate next saturday date
    async getSaturdayDate(timezone) {
        let today = await this.getDate(timezone);
        console.log(` this is ${today}`)

        // Clone date to avoid mutating the original
        let nextSaturday = new Date(today);
        console.log(` this is ${nextSaturday}`)
        // Get the current day of the week (0 = Sunday, ..., 6 = Saturday)

        const currentDateStr = await this.getCurrentDate(timezone);
        let dayOfWeek = new Date(currentDateStr).getDay();
        console.log(` this is ${dayOfWeek}`)
        // Calculate how many days to add to get to next Saturday
        let daysToAdd = (6 - dayOfWeek + 7) % 7 || 7;
        console.log(` this is ${daysToAdd}`)
        nextSaturday = await this.addDaysToDate(today, daysToAdd);
        const [month, day, year] = nextSaturday.split('/').map(Number);

        console.log(` next saturday day is ${day}`)
        return [nextSaturday, day];


    }
    // give only date-- Like 29
    async selectDateInCalendar(date) {
        await this.page.locator(this.calendarButton).click();
        const datePicker = `//*[@aria-label="${date}"][preceding-sibling::*[contains(@class, 'p-datepicker-today')] or following-sibling::*[contains(@class, 'p-datepicker-today')]]`;
        await this.page.locator(datePicker).click();

    }
    
  
}

module.exports = UtilMethods;
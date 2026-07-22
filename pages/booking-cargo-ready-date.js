const UtilMethods = require('../utilities/common-functions/util-methods')
class CargoReadyDate {

  constructor(page, expect, testdata) {
    this.page = page
    this.expect = expect
    this.testdata = testdata
    this.UtilMethods = new UtilMethods(page)
    this.calendar = "//*[@automationdata_id='pickcargoid']"
    this.selectDate = "//*[@id='pn_id_46_panel']/div/div/div[2]/table/tbody/*/*/span"
    this.earliestPickupTime = "//*[@automationdata_id='pickupTimeOptionEarliestId']"
    this.latestPickupTime = "//*[@automationdata_id='pickupTimeOptionLatestId']"
    this.tzName, this.actualCurrentDay, this.actualCurrentDate, this.isweekday, this.displayedDate,this.tzAPIResponse, this.selectedSaturdayDate,this.latestDisplayTime, this.earliestDisplayTime;



  }

  async verifyCargoReadyDate() {
//await this.getServiceCenterLastPickupResponse();
try{
    await this.getTimeZoneResponse();
    await this.getDisplayDate();
    
    await this.getEarliestDisplayTime();
    await this.getLatestDisplayTime();
    await this.getCurrentDateTZ();
    await this.getCurrentDayTZ();

    await this.classifyDayInWeekday();
    await this.validateDate();}
    catch(error)
    {
      console.log(error)
    }
    finally{
    await this.page.close();
    }

  }
  // get date displayed in the calendar on booking step 1 in displayDate variable
  async getDisplayDate() {
    try {
      //await this.page.waitForTimeout(10000);
      this.displayedDate = await this.page.evaluate(() => {
        return this.document.querySelector('#Pickupdate').value;
      });

      console.log(` displayed date is : ${this.displayedDate}`)
    } catch (error) { console.log(error) }
  }
  // get earliest time displayed on UI
  async getEarliestDisplayTime() {
    try {
      await this.page.waitForTimeout(10000)
      this.earliestDisplayTime = await this.page.locator(this.earliestPickupTime).innerText()
      console.log(` earliest displyed time is ${this.earliestDisplayTime}`)

    } catch (error) { console.log(error) }
  }
  // get latest time displayed on UI
  async getLatestDisplayTime() {
    try {
      this.latestDisplayTime = await this.page.locator(this.latestPickupTime).innerText()
      console.log(` earliest displyed time is ${this.latestDisplayTime}`)
    } catch (error) { console.log(error) }

  }
  //get timezone from api
  async getTimeZoneResponse() {
    try {
      //{let tzAPIResponse= await this.UtilMethods.waitForUrlsOnPageLoad(['/timezone','/GetServiceCenterLastPickupTime']);
      this.tzAPIResponse = await this.UtilMethods.getResponseOnlyUrl('/timezone');
      console.log(` tz response is : ${this.tzAPIResponse}`)
      let TZResponseJson = JSON.parse(this.tzAPIResponse);
      this.tzName = await TZResponseJson.response.timeZoneId;
      console.log(` value of timezone name is ${this.tzName}`)
   
      //for(const res of tzAPIResponse)
      //{

      //////  const response=await res.text()
      console.log(`time zone api result ${tzAPIResponse}`)
      // }
    } catch (error) { console.log(error) }
  }
  // get response of getservicecenter pickuptime
  async getServiceCenterLastPickupResponse() {
    try {
      let serviceCenterAPIResponse = await this.UtilMethods.getResponseOnlyUrls('/timezone','/GetServiceCenterPickupTimeForPorts');
     
      console.log(`servicecenter api result ${serviceCenterAPIResponse}`)
      
    } catch (error) { console.log(error) }
  }
  //get current date based on tz
  async getCurrentDateTZ() {
    try {
      this.actualCurrentDate = await this.UtilMethods.getDate(this.tzName);
      console.log(`time zone name is: ${this.tzName} and ${this.actualCurrentDate}`)
    } catch (error) { console.log(error) }
  }
  // get current day
  async getCurrentDayTZ() {
    try {
      this.actualCurrentDay = await this.UtilMethods.getDay(this.tzName);
      console.log(`time zone name is in getCurrenctDay: ${this.tzName} and ${this.actualCurrentDay}`)
    } catch (error) { console.log(error) }
  }
  // classify day in to weekday and weekend
  async classifyDayInWeekday() {
    try {
      this.isweekday = await this.isItWeekday(this.actualCurrentDay);
      console.log(` is it a weekday ? ${this.isweekday}`)
    } catch (error) { console.log(error) }
  }
  async isItWeekday(day) {
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    return weekdays.includes(day);
  }
  // validate if staurday is active in calendar or not
  async validateIsSaturdayActive() {
    try {
      let saturdayDate = await this.UtilMethods.getSaturdayDate(this.tzName);
      console.log(`${saturdayDate} date is saturday date`)
      //await this.selectSaturdayAndVerify(this.actualCurrentDate);
    } catch (error) { console.log(error) }
  }
  // method to select saturday date in calendar and verify that displayed date is staurday
  async selectSaturdayAndVerify() {
    try {
      let [saturdayDate, date] = await this.UtilMethods.getSaturdayDate(this.tzName);
      console.log(`${saturdayDate} date is saturday date`)
      await this.UtilMethods.selectDateInCalendar(date);
      this.selectedSaturdayDate = await this.getDisplayDate();
      console.log(`selected saturday date is ${this.selectedSaturdayDate}`);
    } catch (error) { console.log(error) }
  }
  // validate date based on day and saturday premium
  async validateDate() {
    try {
      if (this.isweekday && !this.testdata.ispremium) {
        await this.expect(this.actualCurrentDate).toBe(this.displayedDate)

        console.log("this.isweekday && !this.testdata.ispremium")
      } else if ((this.actualCurrentDay === "Saturday") && !this.testdata.ispremium) {
        this.actualCurrentDate = await this.UtilMethods.addDaysToDate(this.actualCurrentDate, 2);
        await this.expect(this.actualCurrentDate).toBe(this.displayedDate)
      } else if ((this.actualCurrentDay === "Sunday") && !this.testdata.ispremium) {
        this.actualCurrentDate = await this.UtilMethods.addDaysToDate(this.actualCurrentDate, 1);
        await this.expect(this.actualCurrentDate).toBe(this.displayedDate)
      } else if (this.isweekday && this.testdata.ispremium) {
        await this.expect(this.actualCurrentDate).toBe(this.displayedDate);
        await this.selectSaturdayAndVerify();

      } else if ((this.actualCurrentDay === "Saturday") && this.testdata.ispremium) {
        await this.expect(this.actualCurrentDate).toBe(this.displayedDate);

      } else if ((this.actualCurrentDay === "Sunday") && this.testdata.ispremium) {
        this.actualCurrentDate = await this.UtilMethods.addDaysToDate(this.actualCurrentDate, 1);
        await this.expect(this.actualCurrentDate).toBe(this.displayedDate)
        await this.selectSaturdayAndVerify();
        console.log("(this.actualCurrentDay === unda) && this.testdata.ispremium)")
      } else {
        console.warn("Invalid day or subscription type.");
      }




    } catch (error) { console.log(error) }

  }
  
       
    
  }


module.exports = CargoReadyDate;
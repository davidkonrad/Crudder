/**
 * Crudder test
 *
 * (c) 2026- David Konrad, <davidkonrad at gmail com>
 * @license MIT (https://opensource.org/licenses/MIT)
 *
 * moment() replacements
 *
**/

module.exports = {

	//YYYY-MM-DD
	today_YYYY_MM_DD: function(d) {
		const today = d ? new Date(d) : new Date()
		return today.toISOString().split('T')[0]
	},

	//D, day of week
	today_D: function(d) {
		return d ? new Date(d).getDay() : new Date().getDay()
	},

	//day part of date
	dayPart: function(d) {
		const date = d ? new Date(d) : new Date()
		return date.getUTCDate()
	},

	//HH:mm:ss
	curTime_HH_mm_ss: function() {
		const format_two_digits = function(n) {
			return n < 10 ? '0' + n : n
		}
		const d = new Date()
    const HH = format_two_digits(d.getHours())
    const mm = format_two_digits(d.getMinutes())
    const ss = format_two_digits(d.getSeconds())
    return HH + ':' + mm + ':' + ss
	},

	//dddd
	dayName: function() {
		return new Date().toLocaleDateString('en-US', { weekday: 'long' })
	},

	//current hour
	hour: function(d) {
		return d ? new Date(d).getHours() : new Date().getHours()
	},

	//current minute as per the computer
	minute: function(d) {
		return d ? new Date(d).getMinutes() : new Date().getMinutes()
	},			

	//current month
	month: function(d) {
		const date = d ? new Date(d) : new Date()
		return date.getMonth() + 1
	},

	//month MMMM
	monthName: function(d) {
		const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
		const date = d ? new Date(d) : new Date()
		return monthNames[date.getMonth()]
	},

	year: function(d) {
		return d ? new Date(d).getFullYear() : new Date().getFullYear()
	},

	/**
		* Gets the ISO 8601 week number (zero-based) using local time.
		* @param {Date} date A `Date` object.
		*/
	week: function(d) {
		const date = d ? new Date(d) : new Date()
			
		// get the week's Thursday (over/underflow in date parameter carries over)
		let thursday = new Date(
			date.getFullYear(),
			date.getMonth(),
			date.getDate() - (date.getDay() + 6) % 7 + 3 // Sunday is 0
    )
		/*
			Get January 1 of that Thursday's year. There is no need to
			find the first Thursday of the year since we round down the
			difference in weeks in the next step.
		*/
		let janFirst = new Date(thursday.getFullYear(), 0, 1)
		/*
			The week number is the number of full weeks between `thursday`
			and `janFirst`. Both dates were created in local time, so to
			circumvent DST problems, use equivalent UTC dates (same year,
			month & date but at 00:00:00 in UTC).
		*/
			return Math.floor(
				(
					thursday.getTime() - thursday.getTimezoneOffset() * 60000
					- janFirst.getTime() + janFirst.getTimezoneOffset() * 60000
				) / 604800000 // milliseconds per week
			) + 1
	}
	/**
	* Returns the week number for this date.  dowOffset is the day of week the week
	* "starts" on for your locale - it can be from 0 to 6. If dowOffset is 1 (Monday),
	* the week returned is the ISO 8601 week number.
	* getWeek() was developed by Nick Baicoianu at MeanFreePath: http://www.meanfreepath.com
	* @param int dowOffset
	*	@return int
	*/
/*
	week: function(d, dowOffset) {
		dowOffset = typeof(dowOffset) == 'number' ? dowOffset : 0 //default dowOffset to zero
		const current = new Date()
		var newYear = new Date(d)
		var day = newYear.getDay() - dowOffset //the day of week the year begins on
		day = (day >= 0 ? day : day + 7)

		//var daynum = Math.floor((this.getTime() - newYear.getTime() - this.getTimezoneOffset()-newYear.getTimezoneOffset())*60000)/86400000) + 1
    var daynum = Math.floor((current.getTime() - newYear.getTime() - (current.getTimezoneOffset()-newYear.getTimezoneOffset())*60000)/86400000) + 1;

		var weeknum;
		// if the year starts before the middle of a week
		if(day < 4) {
			weeknum = Math.floor((daynum+day-1)/7) + 1;
			if(weeknum > 52) {
				nYear = new Date(current.getFullYear() + 1,0,1)
				nday = nYear.getDay() - dowOffset
				nday = nday >= 0 ? nday : nday + 7
				// if the next year starts before the middle of	the week, it is week #1 of that year
				weeknum = nday < 4 ? 1 : 53
			}
		} else {
			weeknum = Math.floor((daynum+day-1)/7)
		}
		return weeknum
	},
*/



	
}
	


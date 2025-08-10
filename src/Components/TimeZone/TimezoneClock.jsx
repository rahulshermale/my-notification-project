import React, { useState, useEffect } from 'react';
import moment from 'moment-timezone';

const TimezoneClock = ({ country }) => {



  
  const [time, setTime] = useState(moment().tz('UTC'));





  useEffect(() => {
    const interval = setInterval(() => {
      setTime(moment().tz(country));
    }, 1000);
console.log(country+"Selectd Country");
    return () => clearInterval(interval);
  }, [country]);

  return (
    <div>
      <h2>Time in <br /><br /><br />
        {" "+country}
        </h2> <br /> <br />
      <p>{time.format('dddd, MMMM Do YYYY, h:mm:ss a')}</p>
      <br />
     
<div>

      <p>{time.format('dddd, MMMM Do YYYY, h:mm:ss a')}</p>
      
</div>
    </div>
  );
};

export default TimezoneClock;

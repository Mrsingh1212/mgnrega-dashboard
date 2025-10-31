export const districts = [
  "Pune", "Mumbai", "Nagpur", "Nashik", "Thane", "Aurangabad", "Solapur"
];

export function mockPerformance(district) {
  const now = new Date();
  const months = ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"];
  const trend = Array.from({length:6}).map((_,i)=>({
    month: months[(now.getMonth()-i+12)%12],
    persondays: Math.floor(Math.random()*50000) + 20000
  })).reverse();
  return {
    current: {
      district,
      households: Math.floor(Math.random()*50000)+10000,
      persondays: trend.reduce((a,b)=>a+b.persondays,0),
      wages: (Math.random()*20).toFixed(2),
      avg_days: Math.floor(Math.random()*50)+10,
      last_updated: new Date().toLocaleString()
    },
    trend
  };
}

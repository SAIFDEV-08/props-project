// the below code belongs to App.jxs
import React from 'react'
import Card from '../component/card'
const App = () => {
const jobOpenings = [
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=amazon.com",
    company: "Amazon",
    time: "5 days ago",
    role: "Senior UI/UX Designer",
    tag1: "Part-Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=google.com",
    company: "Google",
    time: "10 days ago",
    role: "Graphic Designer",
    tag1: "Part-Time",
    tag2: "Flexible Schedule",
    pay: "$150–220k",
    location: "Kochi, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=dribbble.com",
    company: "Dribbble",
    time: "12 days ago",
    role: "Senior Motion Designer",
    tag1: "Contract",
    tag2: "Remote",
    pay: "$85/hr",
    location: "Chennai, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=figma.com",
    company: "Figma",
    time: "7 days ago",
    role: "UX Designer",
    tag1: "Full-Time",
    tag2: "In Office",
    pay: "$200–250k",
    location: "Bangalore, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=airbnb.com",
    company: "Airbnb",
    time: "3 days ago",
    role: "Junior UI/UX Designer",
    tag1: "Contract",
    tag2: "Remote",
    pay: "$100/hr",
    location: "Delhi, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=apple.com",
    company: "Apple",
    time: "8 days ago",
    role: "Graphic Designer",
    tag1: "Full-Time",
    tag2: "Flexible Schedule",
    pay: "$85–120k",
    location: "Kerala, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=netflix.com",
    company: "Netflix",
    time: "6 days ago",
    role: "Product Designer",
    tag1: "Full-Time",
    tag2: "Remote",
    pay: "$140–180k",
    location: "Hyderabad, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=meta.com",
    company: "Meta",
    time: "14 days ago",
    role: "Visual Designer",
    tag1: "Part-Time",
    tag2: "Remote",
    pay: "$90/hr",
    location: "Pune, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=microsoft.com",
    company: "Microsoft",
    time: "9 days ago",
    role: "UI Designer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$160–200k",
    location: "Noida, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=adobe.com",
    company: "Adobe",
    time: "11 days ago",
    role: "Interaction Designer",
    tag1: "Contract",
    tag2: "Flexible Schedule",
    pay: "$95/hr",
    location: "Remote, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=spotify.com",
    company: "Spotify",
    time: "4 days ago",
    role: "UX Researcher",
    tag1: "Full-Time",
    tag2: "Remote",
    pay: "$130–170k",
    location: "Remote, India",
  },
  {
    logo: "https://www.google.com/s2/favicons?sz=64&domain=uber.com",
    company: "Uber",
    time: "15 days ago",
    role: "Product UI Designer",
    tag1: "Full-Time",
    tag2: "Hybrid",
    pay: "$110–150k",
    location: "Bangalore, India",
  },
];
  return (
    <div className='parent'>
      {jobOpenings.map(function(i,idx){
        
        return <div key={idx}>
          <Card
        logo={i.logo}
        company={i.company}
        time={i.time}
        role={i.role}
        tag1={i.tag1}
        tag2={i.tag2}
        pay={i.pay}
        location={i.location}
            />
        </div>
      })}
    </div>
    
  )
}

export default App
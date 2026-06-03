import { useState } from 'react'
import './App.css'

const accordionData = [
  {
    id: 1,
    question: "What is SmartAgro?",
    answer:
      "SmartAgro is a platform that helps farmers access crop guidance, weather updates, agricultural experts, and farming resources in one place.",
  },
  {
    id: 2,
    question: "How can I check weather updates?",
    answer:
      "You can visit the Weather section of the website to get real-time weather forecasts and conditions for your location.",
  },
  {
    id: 3,
    question: "Can I get advice from agricultural experts?",
    answer:
      "Yes, SmartAgro connects users with experienced agriculturists who can provide guidance on crops, soil health, and farming practices.",
  },
  {
    id: 4,
    question: "Is SmartAgro free to use?",
    answer:
      "Yes, the core features of SmartAgro are available for free, making farming information accessible to everyone.",
  },
];


function App() {
  const [selected, setSelected] = useState(null);

  const handleAccordion = (id) => {
  setSelected(selected === id ? null : id);
};
 
  return (
    <>
      <div>
        <h1 style={{ textAlign: 'center', margin: '100px auto' }}>Frequently Asked Questions</h1>
        <div className="accordion" style={{border:'1px solid #ccc', padding:'10px', width:'400px', margin:'100px auto', borderRadius:'8px', boxShadow:'0 2px 5px rgba(0,0,0,0.1)'}}>
           {accordionData.map((item, index) => (
          <div key={item.id} onClick={() => handleAccordion(item.id)}>
            <h2 style={{cursor:'pointer'}}>{item.question}</h2>
            <span style={{ cursor: 'pointer' }}>+</span>
            <div>
              {selected === item.id ? <p>{item.answer}</p> : null}
            </div>
          </div>
        ))}  
        </div>
        
      </div>
    </>
  )
}

export default App

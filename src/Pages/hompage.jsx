import React, { useState, useContext } from 'react'
import { useNavigate } from "react-router-dom";
import pdfToText from 'react-pdftotext'
import { datacontext } from './dataprovider';
import Navbar from '../components/Navbar';

const Homepage = () => {
  const [loading, setloading] = useState(false)
  const navigate = useNavigate();
  const { resumepdf, setresumepdf,
    resumetxt, setresumetxt,
    desc, setdesc,unmatch,match,source,getskills} = useContext(datacontext)


  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!resumepdf || !desc) {
      alert('Add description and PDF');
      return;
    }

    try {
      setloading(true)
      console.log("Resume Text:", resumetxt);
      console.log("Resume File:", resumepdf);
      console.log("Job Description:", desc);
      console.log("source:", source);
      console.log('unmatch:',unmatch)
      console.log('match:',match)
      await getskills();
      navigate('/dashboard');
    }
    catch (error) {
      console.log(error)
    }
    finally {
      setloading(false)
    }

  };

  const PdfToText = (event) => {
    const file = event.target.files[0]
    if (!file) return
    pdfToText(file)   //pdfToText returns text (its also a promise)
      .then((text) => setresumepdf(text))
      .catch((error) => console.log('failed to get file'))
  }

  return (
    
    <div>  
      <Navbar/>
      
      {/* <button onClick={()=>navigate('/test')}>test</button> */}



    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center ">
      
      <div className="card p-4 shadow-lg" style={{ width: "500px" }}>
        <h2 className="text-center mb-4">SkillMatch AI</h2>

        <form onSubmit={handleSubmit} >
          <div className="mb-3">
            <label className="form-label">Upload Resume (PDF)</label>
            <input onChange={PdfToText} type="file" className="form-control" accept="application/pdf" />
          </div>



          <div className="mb-3">
            <label className="form-label">Job Description</label>
            <textarea onChange={(e) => setdesc(e.target.value)} className="form-control" rows="5" placeholder="Paste the job description here..."></textarea>
          </div>

          <button disabled={loading} className="btn btn-primary w-100">{loading ? "Analyzing..." : "Analyze"}</button>

        </form>
      </div>
    </div>
    </div>
  )
}
export default Homepage
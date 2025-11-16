import React, { createContext, useState } from "react";

export const datacontext = createContext();

const Dataprovider = ({ children }) => {
  const [resumetxt, setresumetxt] = useState("");
  const [resumepdf, setresumepdf] = useState("");
  const [desc, setdesc] = useState("");
  const [match, setmatch] = useState("");
  const [unmatch, setunmatch] = useState("");
  const [source, setsource] = useState('');

  const APIKEY = import.meta.env.VITE_GROQ_KEY;
    


  const getskills = async () => {

    try {

      console.log("API request at:", new Date().toISOString());
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${APIKEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen/qwen3-32b",
          messages: [
            {
              role: "system",
              content: `You are an assistant that analyzes resumes against job descriptions.
Return ONLY valid JSON with this structure:
{
  "matched": ["skill1", "skill2"],
  "unmatched": ["skill3", "skill4"],
  "sources": {
    "skill3": ["url"],
    "skill4": ["url"]
  }
}
Do not return arrays of objects. Always return "sources" as an object where each unmatched skill is the key and the value is an array of resource URLs.`
            },
            {
              role: "user",
              content: `Here is the resume: ${resumepdf}
Here is the job description: ${desc}

1. Extract matched skills from resume that appear in job description.
2. Extract unmatched skills (skills in job description but not in resume).
3. For each unmatched skill, return 1 official or widely trusted learning resource URLs in JSON format, where the skill is the key and the URLs are values

⚠️ IMPORTANT: Return ONLY valid JSON. Do not include explanations, text, or markdown.`
            }
          ],
          response_format: { type: "json_object" }
        }),
      });

      const data = await response.json();
      const result = data?.choices?.[0]?.message?.content || '{}';
      console.log(result)
      try {
        const parsed = JSON.parse(result);

        setmatch(Array.isArray(parsed.matched) ? parsed.matched : []);
        setunmatch(Array.isArray(parsed.unmatched) ? parsed.unmatched : []);
        setsource(parsed.sources && typeof parsed.sources === "object" ? parsed.sources : {});
      } catch (error) {
        console.error("Failed to parse JSON:", error);
        setmatch([]);
        setunmatch([]);
        setsource([])
      }

    }

    catch (error) {
      console.log(error)
    }
  }

  return (
    <datacontext.Provider
      value={{
        resumepdf,
        setresumepdf,
        resumetxt,
        setresumetxt,
        desc,
        setdesc,
        match,
        setmatch,
        unmatch,
        setunmatch,
        source,
        getskills,
      }}
    >
      {children}
    </datacontext.Provider>
  );
};

export default Dataprovider;
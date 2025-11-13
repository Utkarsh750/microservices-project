import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import CreateComment from "./CreateComment";

function CodeSnippet() {
  const [title, setTitle] = useState();
  const [code, setCode] = useState();
  const [snippets, setSnippets] = useState({});

  const createSnippet = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/v1/snippet", {
        title,
        code,
      });
      console.log(res);
      alert(res.data.message)
    } catch (error) {
      console.log("error occured", error);
    }
  };

  useEffect(() => {
    const fetchSnippets = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/v1/snippet");
        setSnippets(res.data);
      } catch (error) {
        console.log("error while fetching snippet", error);
      }
    };
    fetchSnippets();
  }, []);

  return (
    <div className=" mt-8">
      <form onSubmit={createSnippet} className="flex flex-col space-y-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className=" border rounded px-2 py-1 w-fit"
        />

        <textarea
          name=""
          id=""
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Write a code snippets....."
          className=" border rounded px-2 py-1"
        ></textarea>
        <button className=" bg-black text-white rounded px-6 py-2 cursor-pointer w-fit">
          Add
        </button>
      </form>

      <div className="mt-5 grid md:grid-cols-3 gap-2">
        {Object.values(snippets).map((snippet) => (
          <div key={snippet.id} className="p-3 border rounded">
            <h1 className="font-bold text-xl">{snippet.title}</h1>
            <CreateComment snippet={snippet.id} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default CodeSnippet;

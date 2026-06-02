import { useEffect, useState } from "react";
import axios from "axios";

function Comments() {
  const [comments, setComments] = useState([]);

  const fetchComments = async () => {
    try {
      const response = await axios.get(
        "https://dummy-json.mock.beeceptor.com/comments"
      );
      setComments(response.data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

 return (
  <div className="container">
    <h2 className="text-center">Comments List</h2>

    {comments.map((item) => (
      <div className="row border p-2 my-2" key={item.id}>
        
        {/* Left Column */}
        <div className="col-md-4">
          <b>{item.name}</b>
        </div>

        {/* Right Column */}
        <div className="col-md-8">
          {item.body}
        </div>

      </div>
    ))}
  </div>
);
}

export default Comments;
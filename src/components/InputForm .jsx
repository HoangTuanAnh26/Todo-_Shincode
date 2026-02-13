import React from "react";

export const InputForm = ({taskList, setTaskList}) => {

    const handleSubmit = (e) => {
        e.preventDefault();
        //inputに打ち込んだ文字をコンソールに出力したい
    }

    const handChange = (e) => {
      var input = e.target.value;
      console.log(input);
    }

  return (
    <div className="inputForm">
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handChange}/>
        <button>
            <i className="fa-solid fa-square-plus"></i>
        </button>
      </form>
    </div>
  );
};

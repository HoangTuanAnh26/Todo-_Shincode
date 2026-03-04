import React, { useState } from "react";

export const InputForm = ({taskList, setTaskList}) => {

    const [inputTest, setInputText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        //inputに打ち込んだ文字をコンソールに出力したい
        // console.log(inputTest);

        // たすくを追加する
        setTaskList([
            ...taskList,
            {   
                id: taskList.length,
                text: inputTest
            }
        ]);
        console.log(taskList);

        // inputを空にする
        setInputText("");
    }

    const handChange = (e) => {
      setInputText(e.target.value);
    }

  return (
    <div className="inputForm">
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handChange} value={inputTest}/>
        <button>
            <i className="fa-solid fa-square-plus"></i>
        </button>
      </form>
    </div>
  );
};

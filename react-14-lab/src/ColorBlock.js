import React, { useState, useEffect } from "react";

function ColorBlock() {
    const [color, setColor] = useState("red");

    const changeColor = () => {
        setColor(color === "red" ? "blue" : "red");
    };

    useEffect(() => {
        console.log("Поточний колір:", color);
    }, [color]);

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100vh",
            }}
        >
            <div
                style={{
                    width: "200px",
                    height: "200px",
                    backgroundColor: color,
                    marginBottom: "10px",
                }}
            ></div>

            <button onClick={changeColor}>
                Змінити колір
            </button>
        </div>
    );
}

export default ColorBlock;
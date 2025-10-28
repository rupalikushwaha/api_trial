//   const heading=document.createElement("h1");
//     heading.innerHTML="This is Hello From Js";
//     const root=document.getElementById("root");
//     root.appendChild(heading);
{/* <div id="parent">
    <div id="child">
        <h1>hello h1</h1>
    </div>
</div> */}
const heading=React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},
    [React.createElement("h1",{},"Hello From H1"),
    React.createElement("h1",{},"Hello From H1")]),
    React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},
    [React.createElement("h1",{},"Hello From H1"),
    React.createElement("h1",{},"Hello From H1")]))
);


const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

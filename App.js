const heading = React.createElement("h1" ,
    {id:"heading"} , 
    "Hello World From React");
const root = ReactDOM.createRoot(document.getElementById("root"));

const parent = React.createElement("div",
    {id:"parent"},
   [ React.createElement("div",
        {id:"child"} ,
        [React.createElement("h1", {}, "I am inside H1"),
            React.createElement("h2", {}, "I am inside H2")
        ]
    ),
 React.createElement("div",
        {id:"child"} ,
        [React.createElement("h1", {}, "I am inside H1"),
            React.createElement("h2", {}, "I am inside H2")
        ]
    )]);

root.render(parent);
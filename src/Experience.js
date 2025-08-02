import {useState,useRef} from "react";
import {ToastContainer,toast} from "react-toastify";
import emailjs from "@emailjs/browser";

function Experience()
{
 const [name,setName] = useState("");
 const [exp,setExp] = useState("");
 const [sug,setSug] = useState("");
 const [msg,setMsg] = useState("");
 const [wonder,setWonder] = useState("");


 const rName = useRef();
 const rExp = useRef();
 const rSug = useRef();
 const rWonder = useRef();

 const hName = (event) => {setName(event.target.value);}
 const hExp = (event) => {setExp(event.target.value);} 
 const hSug = (event) => {setSug(event.target.value);}
 const hWonder= (event) => {setWonder(event.target.value);} 
 

 const submit = (event) => 
{
 event.preventDefault();


 if(name.trim() === "")
{
 toast.error("Please enter your name",{autoClose:1000});
 setName("");
 rName.current.focus();
 return;
}
 
if(!name.match(/^[A-Za-z]+$/))
{
 toast.error("Name should be only alphabets",{autoClose:1000});
 setName("");
 rName.current.focus();
 return;
}

if(wonder.trim() === "")
{
 toast.error("State wonder you visited",{autoClose:1000});
 setMsg("");
 setWonder("");
 rWonder.current.focus();
 return;
}

if(exp.trim() === "" )
{
 toast.error("PLease share experience",{autoClose:1000});
 setExp("");
 rExp.current.focus();
 return;
}

if(sug.trim() === "")
{
 toast.error("Please share suggestions",{autoClose:1000});
 setMsg("");
 setSug("");
 rSug.current.focus();
 return;
}

let data={name,wonder,exp,sug};
emailjs.send("service_123456","template_v37qk2a",data,"V96JEgW5SwcWI8k78")
.then(res => {
 setMsg("Your response has been recorded");
 setName("");
 setWonder("");
 setExp("");
 setSug("");
 rName.current.focus();
 
})
.catch(err => {
 toast.error("issue"+err,{autoClose:1000})
});


}
 return(
<>
<h1> Share Your Experience </h1> 
<ToastContainer/>
<form onSubmit={submit}>
<input type="name" placeholder="Enter Your name" onChange={hName} ref={rName} value={name}/><br/><br/>
<input type="text" placeholder="Which Wonder have you visited?" onChange={hWonder} ref={rWonder} value={wonder}/><br/><br/>
<textarea rows={3} cols={25} placeholder="Describe Your Experience" onChange={hExp} ref={rExp} value={exp}></textarea><br/><br/>
<textarea rows={3} cols={25} placeholder="Any Suggestions" onChange={hSug} ref={rSug} value={sug}></textarea><br/><br/>
<input type="submit" value="Share"/>
</form>
<h2> {msg} </h2>


</>
);
}
export default Experience;
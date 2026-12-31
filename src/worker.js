import{pack}from'./core.js';self.onmessage=e=>{try{self.postMessage({result:pack(e.data)})}catch(err){self.postMessage({error:err.message})}};

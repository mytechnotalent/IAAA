function escalateIfNeeded(state){ if(state.blocked) return {escalate:true,title:"needs-human: "+state.task}; return {escalate:false}; }
console.log(JSON.stringify(escalateIfNeeded({blocked:true,task:"unclear spec"}),null,2));

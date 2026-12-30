const fs=require('fs'),path=require('path'),crypto=require('crypto');
async function intake(file,registerFile){const data=await fs.promises.readFile(file);const rec={filename:path.basename(file),sha256:crypto.createHash('sha256').update(data).digest('hex'),size:data.length,at:new Date().toISOString(),action:'intake'};await fs.promises.mkdir(path.dirname(registerFile),{recursive:true});await fs.promises.appendFile(registerFile,JSON.stringify(rec)+'\n');return rec}
if(require.main===module){const f=process.argv[2];if(!f){console.error('Usage: node intake.js <file>');process.exit(2)}intake(f,path.join(__dirname,'vault','register.jsonl')).then(r=>console.log(JSON.stringify(r,null,2)))}
module.exports={intake};

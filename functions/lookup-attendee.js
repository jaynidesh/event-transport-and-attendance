// The caller normalizes and validates IDs before issuing bounded key lookups.
async function findAttendee(id,read,readTickets=async()=>[]) {
 const exact=await read(id);
 if(exact!==null)return {id,attendee:exact};
 if(/^\d+$/.test(id)&&id.length<=37){
  const prefixedId=`EMP${id}`;
  const attendee=await read(prefixedId);
  if(attendee!==null)return {id:prefixedId,attendee};
 }
 const matches=await readTickets(id);
 if(matches.length>1){const error=new Error('Multiple employees share this ticket. Please use your full Ticket ID.');error.code='ambiguous-ticket';throw error;}
 return matches[0]||null;
}
module.exports={findAttendee};

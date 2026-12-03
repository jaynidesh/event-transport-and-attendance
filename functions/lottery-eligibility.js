const ticketKey=ticket=>typeof ticket==='string'?ticket.trim().toUpperCase():'';
const isBlacklisted=(ticket,tickets=[])=>!!ticketKey(ticket)&&tickets.some(value=>ticketKey(value)===ticketKey(ticket));
module.exports={ticketKey,isBlacklisted};

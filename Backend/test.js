// import dns from "dns/promises";

// try {
//   const result = await dns.resolveSrv(
//     "_mongodb._tcp.coding.jhyep5o.mongodb.net"
//   );

//   console.log("SRV Records:", result);
// } catch (err) {
//   console.error("DNS Error:", err);
// }

// import dns from "dns";

// console.log("DNS Servers:", dns.getServers());


import dns from "dns";
import { resolveSrv } from "dns/promises";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

console.log("DNS Servers:", dns.getServers());

try {
  const result = await resolveSrv(
    "_mongodb._tcp.coding.jhyep5o.mongodb.net"
  );

  console.log("SRV Records:", result);
} catch (err) {
  console.error("DNS Error:", err);
}
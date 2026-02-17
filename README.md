1) What is the difference between null and undefined?

যখন কোনো variable declare করা হয় কিন্তু value দেওয়া হয় না তখন সেটি undefined থাকে।
null আমরা নিজেরা assign করি — এটা intentional empty value।

2) What is the use of the map() function in JavaScript? How is it different from forEach()?

map()
1.array এর প্রতিটি element এর উপর কাজ করে।
2.নতুন array return করে।

forEach()
1.শুধু loop চালায়
2.কিছু return করে না

3) What is the difference between == and ===?
1.== (Loose equality)
শুধু value check করে (type convert করে নেয়)।

2.=== (Strict equality)
value + type দুটোই check করে।

4) What is the significance of async/await in fetching API data?

1.async/await → API call সহজ ও readable করে।
2.code clean হয়,বুঝতে সহজ।

5) Explain the concept of Scope in JavaScript (Global, Function, Block).

1.Global Scope
সব জায়গা থেকে ব্যবহার করা যায়।
2.Function Scope
function এর ভিতরে declare করলে বাইরে থেকে পাওয়া যাবে না।
Block Scope
let এবং const block এর ভিতরে limited থাকে।
export async function submitRsvp(entry){
    try{
    await fetch(
      "https://script.google.com/macros/s/AKfycbwEHwNEh9w2zcZsUhs0uk9EqyWgGhOw8uvMzOr3VTAnwk73lSHlv6FhI49oyTi7k3QkUA/exec",
      {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(entry),
      }
    );
    return{
        success: true,
    }
    }
    catch(error) {
        console.error(error)
        throw error
    }
}

export async function GET(request: Request){

    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");

    if (!city){
        return Response.json(
            { error: "City is required"},
            { status: 400 }
        );
    }


    const response =await fetch(`http://localhost:5278/weather?city=${encodeURIComponent(city)}`);

    if(!response.ok){
        return Response.json(
            {error: "Failed to fetch weather data"},
            {status: response.status}
        );
    }

    const data = await response.json();

    return Response.json(data);
}
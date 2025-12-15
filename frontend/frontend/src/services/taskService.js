const BASE = "http://localhost:5000/api/tasks";

export async function fetchTasks() {
    const res = await fetch(BASE);
    return res.json();
}

export async function createTask(title) {
    const res = await fetch(BASE, {
        method:"POST",
        headers: {"Content-Type" : "application/json" },
        body:JSON.stringify({title}),
    });
    return res.json();
}

export async function toggleTask(id) {
    const res = await fetch(`${BASE}/${id}`,{method:"PATCH"});
    return res.json();
}

export async function updateTask(id,title) {
    const res = await fetch(`${BASE}/${id}`,{
        method:"PUT",
        headers:{"Content-Type" : "application/json"},
        body:JSON.stringify({title}),
    });
    return res.json();
}

export async function deleteTask(id) {
    await fetch(`${BASE}/${id}`,{method:"DELETE"});
}
import axios from 'axios';
import { useEffect, useState } from 'react';

export default function CandidateList() {

const [data, setData] = useState([]);

useEffect(() => {
    axios.get("http://localhost:8000/api/candidates")
         .then(res => setData(res.data));
}, []);

return (

<>

<h3>Candidate List</h3>

<table border="1">
<thead>
<tr>
<th>Name</th>
<th>Email</th>
<th>Status</th>
</tr>
</thead>

<tbody>
{data.map(c => (
<tr key={c.id}>
<td>{c.name}</td>
<td>{c.email}</td>
<td>{c.status}</td>
</tr>
))}
</tbody>

</table>


</>
);


}

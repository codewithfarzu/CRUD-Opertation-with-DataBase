import postgres from "postgres";

const sql = postgres({
    host            : 'aws-0-ap-south-1.pooler.supabase.com',
    port            : 5432,
    database        : 'postgres',
    username        : 'postgres.dzsviibbhnpkdfdrnbhk',
    password        : 'Asansol@12farzu',
});

export default sql;
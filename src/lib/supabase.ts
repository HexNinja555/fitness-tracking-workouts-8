import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://nhlkmnodzfdislocubao.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImNkMmNjYWExLTk0MjQtNDgxZS05MmZmLTk2MjlkOTU4NDJmMCJ9.eyJwcm9qZWN0SWQiOiJuaGxrbW5vZHpmZGlzbG9jdWJhbyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzgwOTQyOTA2LCJleHAiOjIwOTYzMDI5MDYsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.GkkxkI6lD7p1gBUW1C-B0FoXEZqijZGoZOmOLA15JBE';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };
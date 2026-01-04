using System.Data;
using Microsoft.Data.SqlClient;

namespace AISolutionsAPI.Data
{
    public class DatabaseHelper
    {
        private readonly string _connectionString;

        public DatabaseHelper(IConfiguration configuration)
        {
            // HARD-CODED CONNECTION STRING FOR DEBUGGING
            _connectionString = "Server=SUNIT_SAH\\MSSQLSERVER01;Database=AISolutionsDB;Integrated Security=True;TrustServerCertificate=True;MultipleActiveResultSets=true;Encrypt=False";

            Console.WriteLine("===========================================");
            Console.WriteLine("💾 DatabaseHelper Constructor Called");
            Console.WriteLine($"💾 Connection String: {_connectionString}");
            Console.WriteLine("===========================================");

            // TEST THE CONNECTION IMMEDIATELY
            try
            {
                using (var conn = new SqlConnection(_connectionString))
                {
                    conn.Open();
                    Console.WriteLine("✅ Connection test SUCCESSFUL in DatabaseHelper");

                    using (var cmd = new SqlCommand("SELECT DB_NAME()", conn))
                    {
                        var dbName = cmd.ExecuteScalar()?.ToString();
                        Console.WriteLine($"✅ Connected to database: {dbName}");
                    }

                    // Test EventRegistrations columns
                    using (var cmd = new SqlCommand(@"
                        SELECT COLUMN_NAME 
                        FROM INFORMATION_SCHEMA.COLUMNS 
                        WHERE TABLE_NAME = 'EventRegistrations' 
                        ORDER BY ORDINAL_POSITION", conn))
                    {
                        using (var reader = cmd.ExecuteReader())
                        {
                            Console.WriteLine("📋 EventRegistrations columns from DatabaseHelper:");
                            while (reader.Read())
                            {
                                Console.WriteLine($"   - {reader.GetString(0)}");
                            }
                        }
                    }

                    conn.Close();
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Connection test FAILED in DatabaseHelper: {ex.Message}");
            }

            Console.WriteLine("===========================================");
        }

        public SqlConnection GetConnection()
        {
            return new SqlConnection(_connectionString);
        }

        public async Task<DataTable> ExecuteQueryAsync(string query, Dictionary<string, object>? parameters = null)
        {
            Console.WriteLine("===========================================");
            Console.WriteLine("📊 ExecuteQueryAsync Called");
            Console.WriteLine($"📊 Query: {query}");
            Console.WriteLine("===========================================");

            using var connection = GetConnection();
            using var command = new SqlCommand(query, connection);

            if (parameters != null)
            {
                foreach (var param in parameters)
                {
                    command.Parameters.AddWithValue(param.Key, param.Value ?? DBNull.Value);
                    Console.WriteLine($"   Parameter: {param.Key} = {param.Value ?? "NULL"}");
                }
            }

            var dataTable = new DataTable();

            try
            {
                await connection.OpenAsync();
                Console.WriteLine("✅ Connection opened");

                using var reader = await command.ExecuteReaderAsync();
                dataTable.Load(reader);

                Console.WriteLine($"✅ Query executed - {dataTable.Rows.Count} rows returned");
                Console.WriteLine($"✅ Columns: {dataTable.Columns.Count}");

                foreach (DataColumn col in dataTable.Columns)
                {
                    Console.WriteLine($"   Column: {col.ColumnName}");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("❌❌❌ ExecuteQueryAsync FAILED ❌❌❌");
                Console.WriteLine($"Error: {ex.Message}");
                Console.WriteLine($"Stack: {ex.StackTrace}");
                throw;
            }

            Console.WriteLine("===========================================");
            return dataTable;
        }

        public async Task<int> ExecuteNonQueryAsync(string query, Dictionary<string, object>? parameters = null)
        {
            using var connection = GetConnection();
            using var command = new SqlCommand(query, connection);

            if (parameters != null)
            {
                foreach (var param in parameters)
                {
                    command.Parameters.AddWithValue(param.Key, param.Value ?? DBNull.Value);
                }
            }

            await connection.OpenAsync();
            return await command.ExecuteNonQueryAsync();
        }

        public async Task<object?> ExecuteScalarAsync(string query, Dictionary<string, object>? parameters = null)
        {
            Console.WriteLine("===========================================");
            Console.WriteLine("📊 ExecuteScalarAsync Called");
            Console.WriteLine($"📊 Query: {query}");
            Console.WriteLine("===========================================");

            using var connection = GetConnection();
            using var command = new SqlCommand(query, connection);

            if (parameters != null)
            {
                foreach (var param in parameters)
                {
                    command.Parameters.AddWithValue(param.Key, param.Value ?? DBNull.Value);
                    Console.WriteLine($"   Parameter: {param.Key} = {param.Value ?? "NULL"}");
                }
            }

            try
            {
                await connection.OpenAsync();
                Console.WriteLine("✅ Connection opened");

                var result = await command.ExecuteScalarAsync();
                Console.WriteLine($"✅ ExecuteScalar completed - Result: {result}");

                return result;
            }
            catch (Exception ex)
            {
                Console.WriteLine("❌❌❌ ExecuteScalarAsync FAILED ❌❌❌");
                Console.WriteLine($"Error: {ex.Message}");
                Console.WriteLine($"Stack: {ex.StackTrace}");
                throw;
            }
        }
    }
}
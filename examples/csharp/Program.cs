using System;
using System.IO;
using System.Runtime.InteropServices;

// CleanSheet v1.0.0 — .NET 8 P/Invoke Integration Example
// Download native library from: https://renderlabels.com/cleansheet/cleansheet-sdk-1.0.0.zip
class Program
{
    [DllImport("cleansheet_ffi", CallingConvention = CallingConvention.Cdecl)]
    private static extern IntPtr cleansheet_eval_json([MarshalAs(UnmanagedType.LPUTF8Str)] string input);

    static void Main()
    {
        string samplePath = Path.Combine("samples", "inputs", "kpi_sheet.csv");
        Console.WriteLine("CleanSheet v1.0.0 (.NET 8 Demo)");
        Console.WriteLine($"Synthetic fixture: {samplePath} (exists={File.Exists(samplePath)})");
        Console.WriteLine("Docs: https://renderlabels.com/cleansheet/manual.html");
    }
}

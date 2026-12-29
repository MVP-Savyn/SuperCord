using System;
using System.Globalization;
using System.Runtime.InteropServices;

internal static class WinBackdrop
{
    [StructLayout(LayoutKind.Sequential)]
    private struct AccentPolicy
    {
        public int AccentState;
        public int AccentFlags;
        public uint GradientColor;
        public int AnimationId;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct WindowCompositionAttributeData
    {
        public int Attribute;
        public IntPtr Data;
        public int SizeOfData;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct Margins
    {
        public int Left;
        public int Right;
        public int Top;
        public int Bottom;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct DwmBlurBehind
    {
        public uint dwFlags;
        [MarshalAs(UnmanagedType.Bool)]
        public bool fEnable;
        public IntPtr hRgnBlur;
        [MarshalAs(UnmanagedType.Bool)]
        public bool fTransitionOnMaximized;
    }

    private const int WCA_ACCENT_POLICY = 19;
    private const int ACCENT_DISABLED = 0;

    private const int DWMWA_SYSTEMBACKDROP_TYPE = 38;
    private const int DWMSBT_NONE = 1;

    private const uint DWM_BB_ENABLE = 0x00000001;
    private const uint DWM_BB_BLURREGION = 0x00000002;
    private const uint DWM_BB_TRANSITIONONMAXIMIZED = 0x00000004;

    [DllImport("user32.dll", SetLastError = true)]
    private static extern int SetWindowCompositionAttribute(IntPtr hwnd, ref WindowCompositionAttributeData data);

    [DllImport("dwmapi.dll")]
    private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);

    [DllImport("dwmapi.dll")]
    private static extern int DwmExtendFrameIntoClientArea(IntPtr hwnd, ref Margins margins);

    [DllImport("dwmapi.dll")]
    private static extern int DwmEnableBlurBehindWindow(IntPtr hwnd, ref DwmBlurBehind blurBehind);

    [DllImport("gdi32.dll")]
    private static extern IntPtr CreateRectRgn(int left, int top, int right, int bottom);

    [DllImport("gdi32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool DeleteObject(IntPtr hObject);

    [DllImport("user32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool IsWindow(IntPtr hwnd);

    [DllImport("user32.dll", SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool SetWindowPos(IntPtr hwnd, IntPtr hwndInsertAfter, int x, int y, int cx, int cy, uint flags);

    private const uint SWP_NOSIZE = 0x0001;
    private const uint SWP_NOMOVE = 0x0002;
    private const uint SWP_NOZORDER = 0x0004;
    private const uint SWP_NOACTIVATE = 0x0010;
    private const uint SWP_FRAMECHANGED = 0x0020;
    private const uint SWP_NOOWNERZORDER = 0x0200;

    private static int ClearAccentPolicy(IntPtr hwnd)
    {
        var offPolicy = new AccentPolicy { AccentState = ACCENT_DISABLED };
        int offSize = Marshal.SizeOf(typeof(AccentPolicy));
        IntPtr offPtr = Marshal.AllocHGlobal(offSize);
        try
        {
            Marshal.StructureToPtr(offPolicy, offPtr, false);
            var data = new WindowCompositionAttributeData { Attribute = WCA_ACCENT_POLICY, Data = offPtr, SizeOfData = offSize };
            return SetWindowCompositionAttribute(hwnd, ref data);
        }
        finally
        {
            Marshal.FreeHGlobal(offPtr);
        }
    }

    [STAThread]
    private static int Main(string[] args)
    {
        if (args.Length < 1)
        {
            Console.Error.WriteLine("Usage: win-backdrop <hwnd-decimal-or-hex> [glass|none]");
            return 2;
        }

        ulong raw;
        string s = args[0].Trim();
        bool parsed = s.StartsWith("0x", StringComparison.OrdinalIgnoreCase)
            ? ulong.TryParse(s.Substring(2), NumberStyles.HexNumber, CultureInfo.InvariantCulture, out raw)
            : ulong.TryParse(s, NumberStyles.Integer, CultureInfo.InvariantCulture, out raw);
        if (!parsed)
        {
            Console.Error.WriteLine("Invalid HWND format: " + s);
            return 2;
        }

        IntPtr hwnd = new IntPtr(unchecked((long)raw));
        if (!IsWindow(hwnd))
        {
            Console.Error.WriteLine("Invalid HWND: " + raw);
            return 3;
        }

        string mode = args.Length >= 2 ? args[1].Trim().ToLowerInvariant() : "glass";
        if (mode != "glass" && mode != "none")
        {
            Console.Error.WriteLine("Invalid mode: " + mode);
            return 2;
        }

        // Disable Windows 11 DWMWA_SYSTEMBACKDROP_TYPE (which forces solid fallback on WA_INACTIVE)
        // and clear any legacy WCA_ACCENT_POLICY (which breaks WS_EX_NOREDIRECTIONBITMAP on Win11 24H2/25H2).
        int noneBackdrop = DWMSBT_NONE;
        int hrBackdrop = DwmSetWindowAttribute(hwnd, DWMWA_SYSTEMBACKDROP_TYPE, ref noneBackdrop, Marshal.SizeOf(typeof(int)));
        int wcaOff = ClearAccentPolicy(hwnd);

        if (mode == "none")
        {
            var bbOff = new DwmBlurBehind
            {
                dwFlags = DWM_BB_ENABLE,
                fEnable = false,
                hRgnBlur = IntPtr.Zero,
                fTransitionOnMaximized = false
            };
            int hrBB = DwmEnableBlurBehindWindow(hwnd, ref bbOff);
            Margins zero = new Margins { Left = 0, Right = 0, Top = 0, Bottom = 0 };
            int hrExt = DwmExtendFrameIntoClientArea(hwnd, ref zero);
            Console.WriteLine("MODE=none HWND=" + raw + " DWM_BD_HR=" + hrBackdrop + " WCA_OFF=" + wcaOff + " BB_HR=" + hrBB + " EXT_HR=" + hrExt);
            return hrBB == 0 ? 0 : 1;
        }

        // Extend DWM frame and enable DwmEnableBlurBehindWindow with an empty region (0,0,-1,-1).
        // On Windows 11 with Chromium's DirectComposition (WS_EX_NOREDIRECTIONBITMAP), this enables
        // true per-pixel alpha transparency while keeping WS_THICKFRAME (Snap, borders, shadows)
        // and NEVER turns opaque when the window loses focus.
        Margins margins = new Margins { Left = -1, Right = -1, Top = -1, Bottom = -1 };
        int hrExtend = DwmExtendFrameIntoClientArea(hwnd, ref margins);

        IntPtr emptyRgn = CreateRectRgn(0, 0, -1, -1);
        if (emptyRgn == IntPtr.Zero)
        {
            Console.Error.WriteLine("CreateRectRgn failed.");
            return 1;
        }
        try
        {
            var bb = new DwmBlurBehind
            {
                dwFlags = DWM_BB_ENABLE | DWM_BB_BLURREGION | DWM_BB_TRANSITIONONMAXIMIZED,
                fEnable = true,
                hRgnBlur = emptyRgn,
                fTransitionOnMaximized = true
            };
            int hrBB = DwmEnableBlurBehindWindow(hwnd, ref bb);
            // Force DWM to immediately flush the initial Acrylic backdrop surface so
            // transparency doesn't shift the first time the window loses focus (WM_NCACTIVATE).
            SetWindowPos(hwnd, IntPtr.Zero, 0, 0, 0, 0,
                SWP_NOMOVE | SWP_NOSIZE | SWP_NOZORDER | SWP_NOOWNERZORDER | SWP_FRAMECHANGED | SWP_NOACTIVATE);
            Console.WriteLine("MODE=glass HWND=" + raw + " DWM_BD_HR=" + hrBackdrop + " WCA_OFF=" + wcaOff + " EXT_HR=" + hrExtend + " BB_HR=" + hrBB);
            return (hrBB == 0 && hrExtend == 0) ? 0 : 1;
        }
        finally
        {
            if (emptyRgn != IntPtr.Zero) DeleteObject(emptyRgn);
        }
    }
}

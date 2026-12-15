package main

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"syscall"
	"unsafe"
)

func cStr(s string) uintptr {
	b, _ := syscall.BytePtrFromString(s)
	return uintptr(unsafe.Pointer(b))
}

func goStr(p uintptr) string {
	if p == 0 {
		return ""
	}
	var out []byte
	for i := uintptr(0); ; i++ {
		b := *(*byte)(unsafe.Pointer(p + i))
		if b == 0 {
			break
		}
		out = append(out, b)
	}
	return string(out)
}

func main() {
	libPath := filepath.Join("..", "..", "target", "release", "cleansheet_ffi.dll")
	if len(os.Args) > 1 {
		libPath = os.Args[1]
	}
	dll := syscall.NewLazyDLL(libPath)
	fnVer := dll.NewProc("cleansheet_version")
	fnFreeStr := dll.NewProc("cleansheet_free_str")
	fnNew := dll.NewProc("cleansheet_wb_new")
	fnClose := dll.NewProc("cleansheet_wb_close")
	fnSetCb := dll.NewProc("cleansheet_wb_set_event_callback")
	fnClearCb := dll.NewProc("cleansheet_wb_clear_event_callback")
	fnSetProp := dll.NewProc("cleansheet_wb_set_property")
	fnGetProp := dll.NewProc("cleansheet_wb_get_property")
	fnSet := dll.NewProc("cleansheet_wb_set_cell")
	fnSetStyle := dll.NewProc("cleansheet_wb_set_cell_style_json")
	fnRecalc := dll.NewProc("cleansheet_wb_recalc")
	fnGet := dll.NewProc("cleansheet_wb_get_cell")

	vp, _, _ := fnVer.Call()
	ver := goStr(vp)
	fnFreeStr.Call(vp)
	if ver != "1.0.0" {
		panic("unexpected version " + ver)
	}

	events := 0
	cb := syscall.NewCallbackCDecl(func(handle uintptr, eventType uintptr, payloadPtr uintptr, userData uintptr) uintptr {
		events++
		payload := goStr(payloadPtr)
		if eventType == 1 && strings.Contains(payload, `"a1":"Z99"`) {
			return 1 // veto
		}
		return 0
	})

	h, _, _ := fnNew.Call()
	fnSetCb.Call(h, cb, 0)
	fnSetProp.Call(h, cStr("title"), cStr("Go SDK Report"))
	tp, _, _ := fnGetProp.Call(h, cStr("title"))
	title := goStr(tp)
	fnFreeStr.Call(tp)
	if title != "Go SDK Report" {
		panic("unexpected title " + title)
	}

	fnSet.Call(h, 0, cStr("A1"), cStr("15"))
	fnSet.Call(h, 0, cStr("A2"), cStr("=A1*3"))
	fnSetStyle.Call(h, 0, cStr("A2"), cStr(`{"bold":true,"number_format":"#,##0.00"}`))
	fnSet.Call(h, 0, cStr("Z99"), cStr("VETOED"))
	zp, _, _ := fnGet.Call(h, 0, cStr("Z99"))
	zVal := goStr(zp)
	fnFreeStr.Call(zp)
	if zVal != "" {
		panic("Z99 should have been vetoed")
	}

	fnRecalc.Call(h)
	gp, _, _ := fnGet.Call(h, 0, cStr("A2"))
	val := goStr(gp)
	fnFreeStr.Call(gp)
	fnClearCb.Call(h)
	fnClose.Call(h)
	if val != "45" {
		panic("unexpected A2 " + val)
	}
	fmt.Printf("Go OO FFI PASS (version=%s, title=%s, A2=%s, events=%d)\n", ver, title, val, events)
}

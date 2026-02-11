def hitung_angsuran_anuitas(bunga_per_bulan):
    pokok = 42288000 - 6500000
    n = 23
    if bunga_per_bulan == 0:
        return pokok / n
    i = bunga_per_bulan
    angsuran = pokok * (i * (1 + i) ** n) / ((1 + i) ** n - 1)
    return angsuran

angsuran_target = 2271000
toleransi = 10  # dalam rupiah
low = 0.0
high = 0.2
counter = 0

while low <= high:
    i = (low + high) / 2
    angsuran = hitung_angsuran_anuitas(i)
    counter += 1

    if abs(angsuran - angsuran_target) <= toleransi:
        print(f"Ditemukan bunga efektif per bulan: {i:.8f} atau {i*100:.6f}%")
        print(f"Angsuran bulanan: Rp{angsuran:,.0f}")
        print(f"Jumlah percobaan yang dilakukan adalah {counter} kali")
        break

    if angsuran > angsuran_target:
        high = i
    else:
        low = i
else:
    print("Tidak ditemukan bunga yang cocok dalam rentang tersebut.")
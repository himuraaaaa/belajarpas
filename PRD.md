src/
├── components/
│   ├── ui/             # Komponen bawaan shadcn/ui (jangan diubah sembarangan)
│   └── shared/         # Komponen reusable (EmptyState.tsx, PageHeader.tsx)
├── features/           # Kelompokkan berdasarkan fitur (misal: books/, auth/)
│   └── [nama-fitur]/
│       ├── components/ # Sub-komponen spesifik fitur (< 180 baris)
│       └── hooks/      # Custom hooks & state logic
├── lib/
│   └── utils.ts        # Helper cn() dari shadcn
└── pages/              # Halaman utama (hanya menyusun layout & memanggil features)

Pakai SOLID, CLEAN, maintanable code, mudah diapahami, maks 200 baris, modular

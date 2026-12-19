<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title inertia>HaloDaffa — Daffa Hafisd Prabowo | Developer Portfolio</title>
    <meta name="theme-color" content="#F6F5F1">

    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect x='1' y='1' width='38' height='38' rx='10' fill='%23252821'/%3E%3Ccircle cx='32.5' cy='8.25' r='1.6' fill='%23B18A64'/%3E%3Cpath d='M7 12.5H10.8C13.6 12.5 15 15 15 20C15 25 13.6 27.5 10.8 27.5H7V12.5Z' stroke='%23F6F5F1' stroke-width='2.1' stroke-linejoin='round' fill='none'/%3E%3Cpath d='M18 12.5V27.5M23.5 12.5V27.5M18 20H23.5' stroke='%23F6F5F1' stroke-width='2.1' stroke-linecap='round' fill='none'/%3E%3Cpath d='M26.5 27.5V12.5H30.5C32.7 12.5 33.8 14 33.8 16.2C33.8 18.4 32.7 19.8 30.5 19.8H26.5' stroke='%23F6F5F1' stroke-width='2.1' stroke-linecap='round' fill='none'/%3E%3Crect x='7' y='31' width='26.8' height='2' rx='1' fill='%2368765B'/%3E%3C/svg%3E">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
</head>
<body class="antialiased selection:bg-[#68765B]/20 selection:text-[#252821]" style="background-color:#F6F5F1;color:#252821;">
    @inertia
</body>
</html>

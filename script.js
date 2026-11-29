let data = JSON.parse(localStorage.getItem('pegawaiSIK')) || [
{id:1,nip:'001',nama:'Englin Tanau',jabatan:'Staff Admin',departemen:'Administrasi',email:'englin@mail.com',noHp:'081200000001',tanggalMasuk:'2024-01-10',status:'Aktif'},
{id:2,nip:'002',nama:'Budi Santoso',jabatan:'Manager',departemen:'Teknologi Informasi',email:'budi@mail.com',noHp:'081200000002',tanggalMasuk:'2023-05-01',status:'Aktif'},
{id:3,nip:'003',nama:'Siti Aminah',jabatan:'Staff Keuangan',departemen:'Keuangan',email:'siti@mail.com',noHp:'081200000003',tanggalMasuk:'2023-06-12',status:'Aktif'},
{id:4,nip:'004',nama:'Andi Pratama',jabatan:'Programmer',departemen:'Teknologi Informasi',email:'andi@mail.com',noHp:'081200000004',tanggalMasuk:'2024-02-01',status:'Aktif'},
{id:5,nip:'005',nama:'Dewi Lestari',jabatan:'HRD',departemen:'SDM',email:'dewi@mail.com',noHp:'081200000005',tanggalMasuk:'2022-11-20',status:'Aktif'},
{id:6,nip:'006',nama:'Rina Marlina',jabatan:'Staff Admin',departemen:'Administrasi',email:'rina@mail.com',noHp:'081200000006',tanggalMasuk:'2024-03-15',status:'Aktif'},
{id:7,nip:'007',nama:'Fajar Nugroho',jabatan:'Staff IT',departemen:'Teknologi Informasi',email:'fajar@mail.com',noHp:'081200000007',tanggalMasuk:'2023-09-10',status:'Nonaktif'},
{id:8,nip:'008',nama:'Putri Ayu',jabatan:'Akuntan',departemen:'Keuangan',email:'putri@mail.com',noHp:'081200000008',tanggalMasuk:'2024-01-05',status:'Aktif'},
{id:9,nip:'009',nama:'Ahmad Hidayat',jabatan:'Supervisor',departemen:'SDM',email:'ahmad@mail.com',noHp:'081200000009',tanggalMasuk:'2022-08-01',status:'Aktif'},
{id:10,nip:'010',nama:'Nadia Fitri',jabatan:'Staff Admin',departemen:'Administrasi',email:'nadia@mail.com',noHp:'081200000010',tanggalMasuk:'2024-04-01',status:'Aktif'},
{id:11,nip:'011',nama:'Rizky Ramadhan',jabatan:'Programmer',departemen:'Teknologi Informasi',email:'rizky@mail.com',noHp:'081200000011',tanggalMasuk:'2023-12-01',status:'Aktif'},
{id:12,nip:'012',nama:'Maya Sari',jabatan:'Staff Keuangan',departemen:'Keuangan',email:'maya@mail.com',noHp:'081200000012',tanggalMasuk:'2024-02-20',status:'Aktif'},
{id:13,nip:'013',nama:'Dimas Aditya',jabatan:'Staff IT',departemen:'Teknologi Informasi',email:'dimas@mail.com',noHp:'081200000013',tanggalMasuk:'2023-07-15',status:'Aktif'},
{id:14,nip:'014',nama:'Lina Wijaya',jabatan:'Staff SDM',departemen:'SDM',email:'lina@mail.com',noHp:'081200000014',tanggalMasuk:'2024-01-22',status:'Nonaktif'},
{id:15,nip:'015',nama:'Yusuf Maulana',jabatan:'Manager',departemen:'Keuangan',email:'yusuf@mail.com',noHp:'081200000015',tanggalMasuk:'2021-05-10',status:'Aktif'},
{id:16,nip:'016',nama:'Intan Permata',jabatan:'Staff Admin',departemen:'Administrasi',email:'intan@mail.com',noHp:'081200000016',tanggalMasuk:'2024-05-02',status:'Aktif'},
{id:17,nip:'017',nama:'Bayu Setiawan',jabatan:'Programmer',departemen:'Teknologi Informasi',email:'bayu@mail.com',noHp:'081200000017',tanggalMasuk:'2023-10-05',status:'Aktif'},
{id:18,nip:'018',nama:'Kartika Dewi',jabatan:'Akuntan',departemen:'Keuangan',email:'kartika@mail.com',noHp:'081200000018',tanggalMasuk:'2022-09-18',status:'Aktif'},
{id:19,nip:'019',nama:'Eko Prasetyo',jabatan:'Staff SDM',departemen:'SDM',email:'eko@mail.com',noHp:'081200000019',tanggalMasuk:'2024-03-01',status:'Aktif'},
{id:20,nip:'020',nama:'Sari Rahmawati',jabatan:'Staff Admin',departemen:'Administrasi',email:'sari@mail.com',noHp:'081200000020',tanggalMasuk:'2023-11-11',status:'Aktif'},
{id:21,nip:'021',nama:'Hendra Wijaya',jabatan:'Manager IT',departemen:'Teknologi Informasi',email:'hendra@mail.com',noHp:'081200000021',tanggalMasuk:'2021-08-15',status:'Aktif'},
{id:22,nip:'022',nama:'Tina Anggraini',jabatan:'Staff Keuangan',departemen:'Keuangan',email:'tina@mail.com',noHp:'081200000022',tanggalMasuk:'2024-02-08',status:'Aktif'},
{id:23,nip:'023',nama:'Agus Salim',jabatan:'Staff Admin',departemen:'Administrasi',email:'agus@mail.com',noHp:'081200000023',tanggalMasuk:'2023-04-20',status:'Nonaktif'},
{id:24,nip:'024',nama:'Fitria Ningsih',jabatan:'Staff SDM',departemen:'SDM',email:'fitria@mail.com',noHp:'081200000024',tanggalMasuk:'2024-06-01',status:'Aktif'},
{id:25,nip:'025',nama:'Rudi Hartono',jabatan:'Programmer',departemen:'Teknologi Informasi',email:'rudi@mail.com',noHp:'081200000025',tanggalMasuk:'2023-08-25',status:'Aktif'},
{id:26,nip:'026',nama:'Wati Susanti',jabatan:'Staff Admin',departemen:'Administrasi',email:'wati@mail.com',noHp:'081200000026',tanggalMasuk:'2024-01-18',status:'Aktif'},
{id:27,nip:'027',nama:'Irfan Hakim',jabatan:'Staff IT',departemen:'Teknologi Informasi',email:'irfan@mail.com',noHp:'081200000027',tanggalMasuk:'2023-09-30',status:'Aktif'},
{id:28,nip:'028',nama:'Desi Ratna',jabatan:'Akuntan',departemen:'Keuangan',email:'desi@mail.com',noHp:'081200000028',tanggalMasuk:'2024-03-10',status:'Aktif'},
{id:29,nip:'029',nama:'Joko Susilo',jabatan:'Staff SDM',departemen:'SDM',email:'joko@mail.com',noHp:'081200000029',tanggalMasuk:'2022-12-05',status:'Aktif'},
{id:30,nip:'030',nama:'Ani Wijayanti',jabatan:'Staff Admin',departemen:'Administrasi',email:'ani@mail.com',noHp:'081200000030',tanggalMasuk:'2024-04-12',status:'Aktif'},
{id:31,nip:'031',nama:'Fauzi Rahman',jabatan:'Programmer',departemen:'Teknologi Informasi',email:'fauzi@mail.com',noHp:'081200000031',tanggalMasuk:'2023-10-20',status:'Aktif'},
{id:32,nip:'032',nama:'Nurul Huda',jabatan:'Staff Keuangan',departemen:'Keuangan',email:'nurul@mail.com',noHp:'081200000032',tanggalMasuk:'2024-02-14',status:'Nonaktif'},
{id:33,nip:'033',nama:'Aldi Saputra',jabatan:'Staff IT',departemen:'Teknologi Informasi',email:'aldi@mail.com',noHp:'081200000033',tanggalMasuk:'2024-05-20',status:'Aktif'},
{id:34,nip:'034',nama:'Sinta Bella',jabatan:'Staff SDM',departemen:'SDM',email:'sinta@mail.com',noHp:'081200000034',tanggalMasuk:'2023-06-30',status:'Aktif'},
{id:35,nip:'035',nama:'Bambang Sutejo',jabatan:'Supervisor',departemen:'Administrasi',email:'bambang@mail.com',noHp:'081200000035',tanggalMasuk:'2021-11-01',status:'Aktif'},
{id:36,nip:'036',nama:'Citra Lestari',jabatan:'Staff Admin',departemen:'Administrasi',email:'citra@mail.com',noHp:'081200000036',tanggalMasuk:'2024-01-30',status:'Aktif'},
{id:37,nip:'037',nama:'Doni Kurniawan',jabatan:'Programmer',departemen:'Teknologi Informasi',email:'doni@mail.com',noHp:'081200000037',tanggalMasuk:'2023-11-15',status:'Aktif'},
{id:38,nip:'038',nama:'Eka Pratiwi',jabatan:'Akuntan',departemen:'Keuangan',email:'eka@mail.com',noHp:'081200000038',tanggalMasuk:'2024-03-25',status:'Aktif'},
{id:39,nip:'039',nama:'Farhan Azis',jabatan:'Staff SDM',departemen:'SDM',email:'farhan@mail.com',noHp:'081200000039',tanggalMasuk:'2024-04-28',status:'Aktif'},
{id:40,nip:'040',nama:'Gita Maharani',jabatan:'Staff Admin',departemen:'Administrasi',email:'gita@mail.com',noHp:'081200000040',tanggalMasuk:'2023-12-12',status:'Nonaktif'},
{id:41,nip:'041',nama:'Hadi Purnomo',jabatan:'Staff IT',departemen:'Teknologi Informasi',email:'hadi@mail.com',noHp:'081200000041',tanggalMasuk:'2024-02-28',status:'Aktif'},
{id:42,nip:'042',nama:'Indah Kusuma',jabatan:'Staff Keuangan',departemen:'Keuangan',email:'indah@mail.com',noHp:'081200000042',tanggalMasuk:'2023-08-08',status:'Aktif'},
{id:43,nip:'043',nama:'Johan Ardiansyah',jabatan:'Staff Admin',departemen:'Administrasi',email:'johan@mail.com',noHp:'081200000043',tanggalMasuk:'2024-05-15',status:'Aktif'},
{id:44,nip:'044',nama:'Kiki Amalia',jabatan:'Staff SDM',departemen:'SDM',email:'kiki@mail.com',noHp:'081200000044',tanggalMasuk:'2024-01-12',status:'Aktif'},
{id:45,nip:'045',nama:'Lukman Nulhakim',jabatan:'Programmer',departemen:'Teknologi Informasi',email:'lukman@mail.com',noHp:'081200000045',tanggalMasuk:'2023-07-22',status:'Aktif'},
{id:46,nip:'046',nama:'Mira Yuliana',jabatan:'Staff Admin',departemen:'Administrasi',email:'mira@mail.com',noHp:'081200000046',tanggalMasuk:'2024-06-10',status:'Aktif'},
{id:47,nip:'047',nama:'Nanda Pratama',jabatan:'Staff IT',departemen:'Teknologi Informasi',email:'nanda@mail.com',noHp:'081200000047',tanggalMasuk:'2023-09-05',status:'Aktif'},
{id:48,nip:'048',nama:'Oktavia Sari',jabatan:'Akuntan',departemen:'Keuangan',email:'oktavia@mail.com',noHp:'081200000048',tanggalMasuk:'2024-03-18',status:'Aktif'},
{id:49,nip:'049',nama:'Pandi Wijaya',jabatan:'Staff SDM',departemen:'SDM',email:'pandi@mail.com',noHp:'081200000049',tanggalMasuk:'2024-04-05',status:'Nonaktif'},
{id:50,nip:'050',nama:'Qori Aisyah',jabatan:'Staff Admin',departemen:'Administrasi',email:'qori@mail.com',noHp:'081200000050',tanggalMasuk:'2024-05-30',status:'Aktif'}
];
let editId = null;
function save(){ localStorage.setItem('pegawaiSIK', JSON.stringify(data)); }
function tampil(){
  let q = document.getElementById('cari').value.toLowerCase();
  let d = document.getElementById('fDept').value;
  let s = document.getElementById('fStatus').value;
  let f = data.filter(x => (x.nama.toLowerCase().includes(q) || x.nip.includes(q) || x.jabatan.toLowerCase().includes(q)) && (!d || x.departemen==d) && (!s || x.status==s));
  document.getElementById('t1').innerText = data.length;
  document.getElementById('t2').innerText = data.filter(x=>x.status=='Aktif').length;
  document.getElementById('t3').innerText = data.filter(x=>x.status=='Nonaktif').length;
  document.getElementById('body').innerHTML = f.map(x=>`<tr><td>${x.nip}</td><td>${x.nama}</td><td>${x.jabatan}</td><td>${x.departemen}</td><td>${x.email}</td><td>${x.noHp}</td><td>${x.tanggalMasuk}</td><td><span class="badge ${x.status=='Aktif'?'':'off'}">${x.status}</span></td><td><button onclick="edit(${x.id})">Edit</button> <button class="merah" onclick="hapus(${x.id})">Hapus</button></td></tr>`).join('');
}
function bukaForm(){ editId=null; document.getElementById('form').style.display='block'; ['fNip','fNama','fJabatan','fEmail','fHp','fTgl'].forEach(i=>document.getElementById(i).value=''); }
function tutupForm(){ document.getElementById('form').style.display='none'; }
function simpan(){
  let o={id:editId||Date.now(),nip:document.getElementById('fNip').value,nama:document.getElementById('fNama').value,jabatan:document.getElementById('fJabatan').value,departemen:document.getElementById('fDepartemen').value,email:document.getElementById('fEmail').value,noHp:document.getElementById('fHp').value,tanggalMasuk:document.getElementById('fTgl').value,status:document.getElementById('fStat').value};
  if(!o.nama||!o.nip){ alert('NIP dan Nama wajib diisi'); return; }
  if(editId){ let i=data.findIndex(x=>x.id==editId); data[i]=o; } else data.push(o);
  save(); tutupForm(); tampil();
}
function edit(id){ let x=data.find(v=>v.id==id); editId=id; document.getElementById('form').style.display='block'; document.getElementById('fNip').value=x.nip; document.getElementById('fNama').value=x.nama; document.getElementById('fJabatan').value=x.jabatan; document.getElementById('fDepartemen').value=x.departemen; document.getElementById('fEmail').value=x.email; document.getElementById('fHp').value=x.noHp; document.getElementById('fTgl').value=x.tanggalMasuk; document.getElementById('fStat').value=x.status; }
function hapus(id){ if(confirm('Hapus pegawai ini?')){ data=data.filter(x=>x.id!=id); save(); tampil(); } }
function exportCSV(){
  let csv = 'NIP,Nama,Jabatan,Departemen,Email,NoHP,TanggalMasuk,Status\n' + data.map(x => x.nip + ',' + x.nama + ',' + x.jabatan + ',' + x.departemen + ',' + x.email + ',' + x.noHp + ',' + x.tanggalMasuk + ',' + x.status).join('\n');
  let blob = new Blob([csv], {type: 'text/csv'});
  let a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'data-pegawai.csv';
  a.click();
}
tampil();
tampil();
// Peta karakter sprite. Setiap huruf mewakili satu pixel, '.' = transparan.
// Untuk menambah sprite: tambahkan array string baru di SPRITES (semua baris sama panjang).

export const PALETTE = {
  k: '#000000', w: '#FFFFFF', r: '#FF004D', o: '#FFA300', y: '#FFEC27',
  g: '#00E436', b: '#29ADFF', n: '#1D2B53', p: '#FF77A8', c: '#AB5236',
  s: '#C2C3C7', '@': '#FFEC27', // '@' = kuning yang berkedip
} as const // '.' = transparan

export type PaletteKey = keyof typeof PALETTE

export const SPRITES = {
  monitor: ['kkkkkkkkkkkkkkkk','kssssssssssssssk','ksnnnnnnnnnnnnsk','ksnnnnnnnnnnnnsk','ksnngnnnnnnnnnsk','ksnnngnnnnnnnnsk','ksnngnn@@@@nnnsk','ksnnnnnnnnnnnnsk','ksnbbbnyynnnnnsk','ksnppnbbbbnnnnsk','ksssssssssssrssk','kkkkkkkkkkkkkkkk','......kkkk......','....kkkkkkkk....'],
  cloudBlue: ['....bbbb....','..bbwwwwbb..','.bwwwwwwwwb.','bwwwwwwwwwwb','.bbbbbbbbbb.'],
  cloudPink: ['....pppp....','..ppwwwwpp..','.pwwwwwwwwp.','pwwwwwwwwwwp','.pppppppppp.'],
  heart: ['............','..kkk..kkk..','.kwrrkkrrrk.','kwwrrrrrrrrk','kwrrrrrrrrrk','krrrrrrrrrrk','.krrrrrrrrk.','..krrrrrrk..','...krrrrk...','....krrk....','.....kk.....','............'],
  joystick: ['....wwww....','...wrrrrw...','...wprrrw...','...wrrrrw...','....wwww....','.....ss.....','.....ss.....','.wwwwwwwwww.','wbbbbbbbbbbw','wbybbbbbbgbw','wbbbbbbbbbbw','.wwwwwwwwww.'], // dipakai di latar hitam
  chest: ['..........y.','..kkkkkkkk..','.kccoccocck.','kccocccoccck','kkkkkkkkkkkk','kccccyycccck','kcccykkyccck','kccccyycccck','kcocccccocck','kccocccccock','kkkkkkkkkkkk','............'],
  flag: ['.kk.........','.ksggggg....','.ksgwggggg..','.ksgggggggg.','.ksggggggg..','.ksgggggg...','.ks.........','.ks.........','.ks.........','.ks.........','cccc........','cccc........'],
  mail: ['............','kkkkkkkkkkkk','kkyyyyyyyykk','kykyyyyyykyk','kyykyyyykyyk','kyyykyykyyyk','kyyyykkyyyyk','kyyyyrryyyyk','kyyyyrryyyyk','kkkkkkkkkkkk','............','............'],

  // Logo kontak versi pixel (12x12)
  linkedin: ['.bbbbbbbbbb.','bbbbbbbbbbbb','bbwwbbbbbbbb','bbwwbbbbbbbb','bbbbbbbbbbbb','bbwwbwwwwbbb','bbwwbwwbwwbb','bbwwbwwbwwbb','bbwwbwwbwwbb','bbwwbwwbwwbb','bbbbbbbbbbbb','.bbbbbbbbbb.'],
  github: ['...kkkkkk...','.kkkkkkkkkk.','.kwkkkkkkwk.','kkwwkkkkwwkk','kkwwwwwwwwkk','kwwwwwwwwwwk','kwwwwwwwwwwk','kkwwwwwwwwkk','kkkwwwwwwkkk','kwwkwwwwkkkk','.kkkwwwwkkk.','...kwwwwk...'],
  email: ['............','............','kkkkkkkkkkkk','kkyyyyyyyykk','kykyyyyyykyk','kyykyyyykyyk','kyyykyykyyyk','kyyyykkyyyyk','kyyyyyyyyyyk','kkkkkkkkkkkk','............','............'],
  whatsapp: ['...gggggg...','.gggggggggg.','.gwwggggggg.','ggwwwggggggg','ggwwgggggggg','gggwwggggggg','ggggwwgwwggg','gggggwwwwggg','gggggggggggg','.gggggggggg.','gggggggggg..','gg..gggg....'],
  // Section musik
  cassette: ['kkkkkkkkkkkkkkkk','knnnnnnnnnnnnnnk','knyyyyyyyyyyyynk','knykkkyyyykkkynk','knykwkyyyykwkynk','knykkkyyyykkkynk','knyyyyyyyyyyyynk','knnnnnnnnnnnnnnk','knnnkkkkkkkknnnk','kkkkkkkkkkkkkkkk'],
  coffee: ['.kkkkkkkkkkk....','.kcccocccock....','.kwwwwwwwwwkkk..','.kwwrrwrrwwk.k..','.kwwrrrrrwwk.k..','.kwwwrrrwwwk.k..','.kwwwwrwwwwkkk..','..kwwwwwwwk.....','...kkkkkkk......','sssssssssssss...'],
  spotify: ['...gggggg...','.gggggggggg.','.gggggggggg.','gggkkkkkkggg','ggkggggggkgg','gggggggggggg','ggggkkkkkggg','gggkgggggkgg','gggggggggggg','.gggkkkkggg.','.ggkggggkgg.','...gggggg...'],
  // Mini game Bug Runner
  bug: ['.k...k.','..k.k..','.rrrrr.','krkrkrk','.rrrrr.','k.k.k.k'],
  error: ['rrrrrrrr','rwrrrrwr','rrwrrwrr','rrrwwrrr','rrrwwrrr','rrwrrwrr','rwrrrrwr','rrrrrrrr'],
  coffeeItem: ['.s.s..','......','kkkkk.','kcccckk','kwwwk.k','kwwwkkk','.kkk...'],
  cloudSmall: ['..ss..','.ssss.','ssssss'],
  steam: ['.s...s...s.','s...s...s..','.s...s...s.','..s...s...s'],
  instagram: ['.pppppppppp.','p..........p','p........p.p','r...rrrr...r','r..r....r..r','r..r....r..r','o..o....o..o','o..o....o..o','o...oooo...o','y..........y','y..........y','.yyyyyyyyyy.'],
}

export type SpriteName = keyof typeof SPRITES

// Avatar ala Minecraft dari foto profil. Warna kulit & rambut diambil dari foto,
// jadi memakai palet sendiri (dipakai lewat prop `palette` di PixelSprite).
export const AVATAR_PALETTE = {
  H: '#1a2330', h: '#33435a', // rambut, kilau rambut
  L: '#dcb49b', S: '#c99a7e', s: '#a8755a', // kulit terang, kulit, bayangan
  G: '#111111', l: '#cfe3ef', // bingkai & pantulan kacamata
  W: '#f2f2f2', e: '#2b1d16', m: '#8f5444', // putih mata, pupil, mulut
} as const

export const AVATAR = [
  'HHHHHHHHHHHHHHHH',
  'HHHhhHHHHHHHhHHH',
  'HHHHHHHHHHHHHHHH',
  'HHHHHHHHHHHHHHHH',
  'HLLLLHHHHHHHHHHH',
  'HLSSSSSSHHHHHHHH',
  'HSSSSSSSSSSSHHHH',
  'HSHHHSSSSSHHHSHH',
  'HGGGGGGSSGGGGGGH',
  'SGlWeWGGGGWeWlGS',
  'SGSSSSGSSGSSSSGS',
  'SGGGGGGSSGGGGGGS',
  'SSSSSSSssSSSSSSs',
  'sSSSSSSSSSSSSSSs',
  'sSSSSmmmmmmSSSss',
  'ssSSSSSSSSSSSsss',
]

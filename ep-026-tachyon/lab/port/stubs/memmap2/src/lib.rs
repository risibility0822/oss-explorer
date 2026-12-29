//! 瀏覽器沒有 mmap：把整個檔案讀進記憶體（8 位元組對齊），介面跟 memmap2 一樣。
use std::{fs::File, io::{Read, Seek}, ops::Deref};
pub enum Advice { WillNeed, PopulateRead, Random, Sequential, Normal }
pub struct Mmap { buf: Vec<u64>, len: usize }
impl std::fmt::Debug for Mmap { fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result { write!(f, "Mmap({})", self.len) } }
impl Mmap {
    /// # Safety
    /// 簽名照原本；這裡只是一般讀檔。
    pub unsafe fn map(f: &File) -> std::io::Result<Mmap> {
        let len = f.metadata()?.len() as usize;
        let mut buf = vec![0u64; len.div_ceil(8)];
        let mut f = f; f.rewind()?;
        let b = std::slice::from_raw_parts_mut(buf.as_mut_ptr() as *mut u8, len);
        f.read_exact(b)?;
        Ok(Mmap { buf, len })
    }
    pub fn advise(&self, _: Advice) -> std::io::Result<()> { Ok(()) }
    pub fn advise_range(&self, _: Advice, _: usize, _: usize) -> std::io::Result<()> { Ok(()) }
}
impl Deref for Mmap { type Target = [u8]; fn deref(&self) -> &[u8] { unsafe { std::slice::from_raw_parts(self.buf.as_ptr() as *const u8, self.len) } } }
impl AsRef<[u8]> for Mmap { fn as_ref(&self) -> &[u8] { self } }

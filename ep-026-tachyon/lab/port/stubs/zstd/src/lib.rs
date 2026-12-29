//! 瀏覽器版只查詢、不讀 zstd 傾印，所以這裡是空殼：一呼叫就回錯誤。
use std::io::{BufRead, Error, Read, Result};
fn no<T>() -> Result<T> { Err(Error::other("zstd is not included in the web build")) }
pub mod zstd_safe { pub fn find_frame_compressed_size(_: &[u8]) -> std::result::Result<usize, usize> { Err(0) } }
pub mod bulk { pub fn decompress(_: &[u8], _: usize) -> super::Result<Vec<u8>> { super::no() } pub fn compress(_: &[u8], _: i32) -> super::Result<Vec<u8>> { super::no() } }
pub mod stream { pub mod read {
  use super::super::*;
  pub struct Decoder<R>(std::marker::PhantomData<R>);
  impl<R: Read> Decoder<std::io::BufReader<R>> { pub fn new(_: R) -> Result<Self> { no() } }
  impl<R: BufRead> Decoder<R> { pub fn with_buffer(_: R) -> Result<Self> { no() } }
  impl<R> Decoder<R> { pub fn window_log_max(&mut self, _: u32) -> Result<()> { no() } }
  impl<R> Read for Decoder<R> { fn read(&mut self, _: &mut [u8]) -> Result<usize> { no() } }
} }

//! 空殼：原型不解 JPEG（板子裡的 JPEG 圖片跟外殼無關）。
#![allow(non_camel_case_types)]
use std::io; use std::marker::PhantomData;
#[derive(Clone, Copy, PartialEq)] pub enum ColorSpace { JCS_CMYK, JCS_RGB, JCS_YCCK }
fn no<T>() -> io::Result<T> { Err(io::Error::other("no jpeg")) }
pub struct Decompress<R>(PhantomData<R>);
impl<'a> Decompress<&'a [u8]> { pub fn new_mem(_: &'a [u8]) -> io::Result<Self> { no() } pub fn color_space(&self) -> ColorSpace { ColorSpace::JCS_RGB } pub fn to_colorspace(self, _: ColorSpace) -> io::Result<decompress::DecompressStarted<&'a [u8]>> { no() } }
pub mod decompress { use super::*; pub struct DecompressStarted<R>(pub(crate) PhantomData<R>);
impl<R> DecompressStarted<R> { pub fn width(&self) -> usize { 0 } pub fn height(&self) -> usize { 0 } pub fn read_scanlines_into(&mut self, _: &mut [u8]) -> io::Result<()> { no() } pub fn read_scanlines<T>(&mut self) -> io::Result<Vec<T>> { no() } pub fn finish(self) -> io::Result<()> { no() } } }

//! 空殼：原型不載入外部動態函式庫。
use std::{fmt, marker::PhantomData, ops::Deref, ffi::OsStr};
#[derive(Debug)] pub struct Error; impl fmt::Display for Error { fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result { f.write_str("dynamic libraries are not available") } } impl std::error::Error for Error {}
#[derive(Debug)] pub struct Library;
pub struct Symbol<'a, T>(T, PhantomData<&'a ()>);
impl<T> Deref for Symbol<'_, T> { type Target = T; fn deref(&self) -> &T { &self.0 } }
impl Library { pub unsafe fn new<P: AsRef<OsStr>>(_: P) -> Result<Library, Error> { Err(Error) } pub unsafe fn get<T>(&self, _: &[u8]) -> Result<Symbol<'_, T>, Error> { Err(Error) } }

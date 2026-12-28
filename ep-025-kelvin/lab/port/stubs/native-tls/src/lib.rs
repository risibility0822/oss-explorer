//! 空殼：這個原型不連網，只讓 Kelvin 引擎編得過。
use std::{fmt, io::{self, Read, Write}};
#[derive(Debug)] pub struct Error; impl fmt::Display for Error { fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result { f.write_str("network is not available") } } impl std::error::Error for Error {}
pub struct TlsStream<S>(S);
impl<S> TlsStream<S> { pub fn get_ref(&self) -> &S { &self.0 } pub fn get_mut(&mut self) -> &mut S { &mut self.0 } }
impl<S: Read> Read for TlsStream<S> { fn read(&mut self, b: &mut [u8]) -> io::Result<usize> { self.0.read(b) } }
impl<S: Write> Write for TlsStream<S> { fn write(&mut self, b: &[u8]) -> io::Result<usize> { self.0.write(b) } fn flush(&mut self) -> io::Result<()> { self.0.flush() } }
pub struct TlsConnector; pub struct Builder;
impl TlsConnector { pub fn builder() -> Builder { Builder } pub fn connect<S: Read + Write>(&self, _: &str, _: S) -> Result<TlsStream<S>, Error> { Err(Error) } }
impl Builder { pub fn build(&self) -> Result<TlsConnector, Error> { Ok(TlsConnector) } }

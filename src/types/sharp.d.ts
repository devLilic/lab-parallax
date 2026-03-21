declare module 'sharp' {
  type SharpInput = Buffer | string

  type RawOptions = {
    width: number
    height: number
    channels: number
  }

  type BufferInfo = {
    width: number
    height: number
    channels: number
  }

  type BufferResult = {
    data: Buffer
    info: BufferInfo
  }

  type SharpInstance = {
    ensureAlpha(): SharpInstance
    png(): SharpInstance
    threshold(value: number): SharpInstance
    toColorspace(value: string): SharpInstance
    recomb(matrix: number[][]): SharpInstance
    toBuffer(options?: { resolveWithObject?: boolean }): Promise<BufferResult>
    toFile(outputPath: string): Promise<unknown>
  }

  function sharp(
    input: SharpInput,
    options?: { raw?: RawOptions },
  ): SharpInstance

  export default sharp
}

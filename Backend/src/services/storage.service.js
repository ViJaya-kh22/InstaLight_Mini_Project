const ImageKit = require('@imagekit/nodejs')

const client = new ImageKit({
  privateKey : process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(buffer) {
  const result = await client.files.upload({
    file : buffer.toString('base64'),
    fileName : "image.jpg",
  })

  return result
}


async function deleteFile(fileId) {
    await client.files.delete(fileId) 
}


module.exports = {uploadFile , deleteFile}
/**
 * Builds portable ZIP archives for the small runtime packages.
 * @since 2.0.0
 * @why #5 requires identical output across source timestamps and host archivers.
 */
import { crc32 } from 'node:zlib';

const zipVersion = 20;
const utf8Names = 1 << 11;
const epochDate = 0x21;
const regularFileMode = 0o100644;

/**
 * Creates a ZIP with fixed metadata and stored entries.
 * @param {Map<string, Buffer>} entries Portable relative paths and canonical file bytes.
 * @returns {Buffer} Complete deterministic ZIP file.
 * @throws {RangeError} When the small archives exceed ZIP32 limits.
 */
export function createStoredZip(entries) {
  const localRecords = [];
  const centralRecords = [];
  let offset = 0;

  for (const name of [...entries.keys()].sort()) {
    const filename = Buffer.from(name, 'utf8');
    const bytes = entries.get(name);
    const checksum = crc32(bytes);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(zipVersion, 4);
    writeEntryMetadata(local, 6, filename, bytes, checksum);
    localRecords.push(local, filename, bytes);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE((3 << 8) | zipVersion, 4);
    central.writeUInt16LE(zipVersion, 6);
    writeEntryMetadata(central, 8, filename, bytes, checksum);
    central.writeUInt32LE(regularFileMode * 65536, 38);
    central.writeUInt32LE(offset, 42);
    centralRecords.push(central, filename);
    offset += local.length + filename.length + bytes.length;
  }

  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.size, 8);
  end.writeUInt16LE(entries.size, 10);
  end.writeUInt32LE(centralRecords.reduce((size, part) => size + part.length, 0), 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...localRecords, ...centralRecords, end]);
}

function writeEntryMetadata(record, start, filename, bytes, checksum) {
  record.writeUInt16LE(utf8Names, start);
  record.writeUInt16LE(epochDate, start + 6);
  record.writeUInt32LE(checksum, start + 8);
  record.writeUInt32LE(bytes.length, start + 12);
  record.writeUInt32LE(bytes.length, start + 16);
  record.writeUInt16LE(filename.length, start + 20);
}

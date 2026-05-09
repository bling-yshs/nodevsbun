/**
 * 获取命令行参数的最后一个字符。
 *
 * @param value 命令行参数。
 * @returns 参数的最后一个字符。
 */
function getLastCharacter(value: string): string {
  return value.at(-1) ?? "";
}

/**
 * 执行脚本入口逻辑。
 */
function main(): void {
  const input = process.argv[2] ?? "";

  console.log(getLastCharacter(input));
}

main();

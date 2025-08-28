import { createWalletClient, custom, parseEther, defineChain, createPublicClient, formatEther } from 'https://esm.sh/viem';
import { contractAddress, abi} from './constants.js';


const connectButton = document.getElementById('connectButton');
const balanceButton = document.getElementById('balanceButton');
const fundButton = document.getElementById('fundButton');
const ethAmountInput = document.getElementById('ethAmount');




let walletClient;



async function connect(){
    if (typeof window.ethereum !== 'undefined') {
        walletClient = createWalletClient({
            transport: custom(window.ethereum)
        });
        await walletClient.requestAddresses();
        console.log('MetaMask is installed');
        connectButton.innerText = 'Connected';
    } else {
        connectButton.innerText = 'Install MetaMask';
    }
}

connectButton.onclick = connect;


let publicClient;
async function fund() {
    const ethAmount = ethAmountInput.value;
    if (typeof window.ethereum !== 'undefined') {

        walletClient = createWalletClient({
            transport: custom(window.ethereum)
        });
        const [connectedAddress] = await walletClient.requestAddresses();
        // const currentChain = await getCurrentChain(walletClient);

        const currentChain = defineChain({
            id: 31337,
            name: "Custom chain", 
            nativeCurrency: {
            name: "Ether",
            symbol: "ETH",
            decimals: 18,
            },
            rpcUrls: {
            default: { http: ["http://127.0.0.1:8545"] },
            },
        });
        publicClient = createPublicClient({
            transport: custom(window.ethereum)
        });
        const { request } = await publicClient.simulateContract({
            address: contractAddress,
            abi: abi,
            functionName: 'fund',
            account: connectedAddress,
            chain: currentChain,
            value: parseEther(ethAmount),
        });
        const hash = await walletClient.writeContract(request);
        console.log(hash);
    } else {
        connectButton.innerText = 'Install MetaMask';
    }
}

fundButton.onclick = fund
balanceButton.onclick = getBalance;


async function getBalance() {
    if (typeof window.ethereum !== 'undefined') {
         publicClient = createPublicClient({
            transport: custom(window.ethereum)
        });
        const balance = await publicClient.getBalance({
            address: contractAddress,
        });
        console.log(formatEther(balance));
    }
}





// async function getCurrentChain(client) {

//   const chainId = await client.getChainId();
// ​
//   const currentChain = defineChain({
//     id: chainId,
//     name: "Custom chain", 
//     nativeCurrency: {
//       name: "Ether",
//       symbol: "ETH",
//       decimals: 18,
//     },
//     rpcUrls: {
//       default: { http: ["http://localhost:8545"] },
//     },
//   });
//   return currentChain;
// }



  //    "number": 2,
  // "coinbase": "0x0000000000000000000000000000000000000000",
  // "beneficiary": "0x0000000000000000000000000000000000000000",